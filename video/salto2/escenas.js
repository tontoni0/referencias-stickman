// Escenas de "El salto", parte 2: El video. Estilo cálido (lib/calido.js + lib/salto.js).
// En la parte 1 ganó 🏀 (le cuentas primero a Leo). Abre con la tarjeta del voto y sigue en la ventana de Leo.
// Termina con la decisión: ¿aceptas el reto de Mauti? 🔥 Sí / 🧊 No, no tengo nada que probar.

// Momentos que también usa mezcla.py. Si cambias uno, cámbialo allá.
const LANZA = M.pecho - 0.75;          // Mauti suelta el balón
const ATRAPA = M.pecho - 0.05;         // el balón te pega en el pecho

const pinta = (sel, svg) => { $(sel).innerHTML = svg; };
const pop = (el, t, t0, d = 0.3) => { const p = clamp((t - t0) / d); el.style.opacity = p; el.style.transform = `scale(${lerp(0.7, 1, ease.outBack(p))})`; };
const foco = (t, s, qx, qy) => [t, s, clamp(-s * (qx - 540), -(s - 1) * 540, (s - 1) * 540), clamp(-s * (qy - 960), -(s - 1) * 960, (s - 1) * 960)];
const sacude = (id, t, t0, d = 0.35, a = 14) => { if (t > t0 && t < t0 + d) $(`#esc-${id} .cam`).style.transform += ` translate(${Math.sin(t * 90) * a}px, ${Math.cos(t * 70) * a * 0.7}px)`; };
const onomato = (el, t, t0, d = 0.9) => { const p = clamp((t - t0) / d); el.style.opacity = p > 0 && p < 1 ? 1 - p * p : 0; el.style.transform = `scale(${lerp(0.6, 1.15, ease.outBack(clamp(p * 3)))}) rotate(-6deg)`; };

// Las tarjetas de los scouts en chiquito, para tenerlas en la mano.
const cartaUSA = (x, y, rot = 0, k = 1) => `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${k})"><rect x="-56" y="-34" width="112" height="68" rx="7" fill="#f2efe8" stroke="${LINEA}" stroke-width="5"/><rect x="-56" y="-34" width="112" height="15" fill="#1f3a6a"/><rect x="-40" y="-4" width="60" height="8" fill="#1f3a6a" opacity=".5"/></g>`;
const cartaESP = (x, y, rot = 0, k = 1) => `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${k})"><rect x="-56" y="-34" width="112" height="68" rx="7" fill="#1b1a20" stroke="${LINEA}" stroke-width="5"/><rect x="-56" y="-34" width="112" height="15" fill="#8a1f2a"/><rect x="-40" y="-4" width="60" height="8" fill="#f2efe8" opacity=".5"/></g>`;
const tarjetaESP = (id, top) => `<div class="tarjeta-scout esp" id="${id}" style="top:${top}px"><span class="band">🇪🇸</span>
    <div class="org">CLUB VALMAR</div><div class="liga">EUROLIGA · ESPAÑA</div><div class="nom">Andrés Ferrer · scout</div></div>`;

// Tú de casa (sudadera y paliacate al cuello) con las dos tarjetas en la mano derecha.
function tuConTarjetas(x, y, r, o = {}) {
  const pose = o.pose || POSE.manoD, m = manoEn(x, y, r, 1.1, 1, pose);
  return SALTO.tu(x, y, r, { brazoD: pose, ...o }) + cartaUSA(m[0] - r * 0.15, m[1] - r * 0.45, -12, r / 100) + cartaESP(m[0] + r * 0.2, m[1] - r * 0.35, 9, r / 100);
}

const malla = (x0, x1, y0, y1) => {
  let s = '';
  for (let x = x0 - (y1 - y0); x < x1; x += 46) s += `<line x1="${x}" y1="${y1}" x2="${x + (y1 - y0)}" y2="${y0}" stroke="#8a8a92" stroke-width="3" opacity=".7"/><line x1="${x}" y1="${y0}" x2="${x + (y1 - y0)}" y2="${y1}" stroke="#8a8a92" stroke-width="3" opacity=".7"/>`;
  return `<defs><clipPath id="malla-c"><rect x="${x0}" y="${y0}" width="${x1 - x0}" height="${y1 - y0}"/></clipPath></defs><g clip-path="url(#malla-c)">${s}</g>`;
};

const FACHADA = fachadaLeo();
const clipVentana = `<defs><clipPath id="vent-leo"><rect x="${VENTANA_LEO[0]}" y="${VENTANA_LEO[1]}" width="${VENTANA_LEO[2]}" height="${VENTANA_LEO[3]}"/></clipPath></defs>`;

// ---------- 1. El voto: ganó Leo ----------
ESCENAS.voto = {
  html: lienzo(`${FACHADA.atras}${FACHADA.frente}${luzFachadaLeo()}`) + `<div class="full" style="background:rgba(10,8,20,.6)"></div>`,
  fijo: `<div class="decide-tit" style="font-size:96px;top:380px">USTEDES<br>ELIGIERON</div>
    <div class="opcion" id="vo-a" style="top:780px;font-size:96px;border-color:#ffcf5a;background:rgba(255,207,90,.18)"><span class="emo">🏀</span><span class="txt">A LEO</span></div>
    <div class="titulo-serie" style="top:1180px;font-size:110px">EL SALTO<small>PARTE 2</small></div>`,
  camara: { de: { s: 1.05, x: 0, y: 0 }, a: { s: 1.12, x: 0, y: 0 } },
  update(lt, dur, t) {
    pop($('#vo-a'), t, 0.15, 0.35);
  },
};

// ---------- 2. Le tocas la ventana a Leo ----------
ESCENAS.ventana = {
  html: lienzo(`${clipVentana}${FACHADA.atras}<g id="ve-leo" clip-path="url(#vent-leo)"></g>${FACHADA.frente}<g id="ve-tu"></g>${luzFachadaLeo()}`),
  camara: { claves: [[INI.ventana, 1.0, 0, 0], foco(M.tocas, 1.12, 560, 1100), foco(FIN('ventana'), 1.25, 600, 1080)] },
  update(lt, dur, t) {
    // tocas: la mano va y viene junto a la ventana
    const toca = t > M.tocas - 0.4 && t < M.tocas + 0.9;
    const golpe = toca ? Math.abs(Math.sin((t - M.tocas) * 14)) * 0.25 : 0;
    const muestra = t > M.tarjetas - 0.5;
    pinta('#ve-tu', sombraPiso(260, 1705, 130) + (muestra
      ? tuConTarjetas(260, 1700, 112, { cara: 'feliz', mira: 0.7, miraY: -0.4, parpadeo: parpadea(t, 1), pose: [[0.9, -0.1], [1.5, -0.9]] })
      : SALTO.tu(260, 1700, 112, { cara: 'normal', mira: 0.7, miraY: -0.4, parpadeo: parpadea(t, 1), brazoD: toca ? [[0.95, -0.3], [1.55 + golpe, -1.25]] : 'abajo' })));
    // Leo se asoma a la ventana
    const sale = ease.outCubic(clamp((t - M.tocas - 0.5) / 0.5));
    pinta('#ve-leo', sale > 0 ? SALTO.leo(700, lerp(1900, 1420, sale), 95, { cara: muestra ? 'miedo' : 'alerta', mira: -0.7, miraY: 0.3, parpadeo: parpadea(t, 3) }) : '');
  },
};

// ---------- 3. Leo grita y brinca en la cama ----------
ESCENAS.grita = {
  html: lienzo(`${cuartoLeo()}<g id="gr-per"></g>${luzCuartoLeo()}`),
  fijo: `<div class="onomato" id="gr-a" style="top:250px;left:90px;font-size:190px;color:#ffcf5a">¡AAAH!</div>
    <div class="onomato" id="gr-b" style="top:330px;left:300px;font-size:170px;color:#ff7ad9">¡NO MAMES!</div>`,
  camara: { de: { s: 1.05, x: 0, y: -30 }, a: { s: 1.12, x: 0, y: -60 } },
  update(lt, dur, t) {
    const brinco = Math.abs(Math.sin((t - INI.grita) * Math.PI * 2.4)) * 140;
    let s = sombraPiso(370, 1395, 110 - brinco * 0.3);
    s += SALTO.leo(370, 1390 - brinco, 92, { brazoI: 'alto', brazoD: 'alto', cara: 'habla', mira: 0.5, parpadeo: false });
    s += sombraPiso(870, 1775, 130) + tuConTarjetas(870, 1770, 100, { cara: 'feliz', mira: -0.6, miraY: -0.3, parpadeo: parpadea(t, 2) });
    pinta('#gr-per', s);
    onomato($('#gr-a'), t, INI.grita + 0.1);
    onomato($('#gr-b'), t, M.grita2 - 0.15);
    sacude('grita', t, INI.grita + 0.1, 0.4, 12);
    sacude('grita', t, M.grita2 - 0.1, 0.4, 12);
  },
};

// ---------- 4. Y luego se queda callado ----------
ESCENAS.callado = {
  html: lienzo(`${cuartoLeo({ led: 0.4 })}<g id="ca-per"></g><g id="ca-luz"></g>`),
  camara: { claves: [[INI.callado, 1.05, 0, -30], foco(M.callado2, 1.35, 400, 1000), foco(FIN('callado'), 1.55, 400, 960)] },
  update(lt, dur, t) {
    // aterriza del último brinco y se queda tieso, viendo las tarjetas
    const cae = clamp((t - INI.callado) / 0.3);
    let s = sombraPiso(370, 1395, 110);
    s += SALTO.leo(370, 1390 - (1 - ease.outCubic(cae)) * 90, 92, { brazoI: cae < 1 ? 'alto' : 'abajo', brazoD: cae < 1 ? 'alto' : 'abajo',
      cara: t > M.callado2 - 0.3 ? 'triste' : 'serio', mira: 0.7, miraY: 0.4, parpadeo: parpadea(t, 4) });
    s += sombraPiso(870, 1775, 130) + tuConTarjetas(870, 1770, 100, { cara: 'alerta', mira: -0.6, miraY: -0.3, parpadeo: parpadea(t, 2) });
    pinta('#ca-per', s);
    // la tira de LED se apaga poco a poco
    const led = lerp(1, 0.35, clamp((t - INI.callado) / 2));
    pinta('#ca-luz', luzCuartoLeo({ led }));
  },
};

// ---------- 5. Agarra la tarjeta de España: "Fui yo" ----------
ESCENAS.fuiyo = {
  html: lienzo(`<g style="filter:blur(7px)">${cuartoLeo({ led: 0.35 })}</g><g id="fu-leo"></g>${luzCuartoLeo({ led: 0.35 })}`),
  camara: { claves: [[INI.fuiyo, 1.0, 0, 0], [M.fui - 0.3, 1.08, 0, 30], foco(M.fui + 0.2, 1.45, 540, 760), foco(FIN('fuiyo'), 1.55, 540, 760)] },
  update(lt, dur, t) {
    const r = 190, x = 540, y = 1900;
    const toma = t > M.espana - 0.3;
    const m = manoEn(x, y, r, 0.96, 1, BRAZOS.pecho(1));
    let s = SALTO.leo(x, y, r, { brazoD: toma ? 'pecho' : 'abajo', cara: t > M.fui - 0.2 ? 'triste' : 'serio', mira: t > M.mira - 0.3 ? -0.8 : 0.4, miraY: t > M.mira - 0.3 ? 0.6 : 0.2, parpadeo: parpadea(t, 4) });
    if (toma) s += cartaESP(m[0] + r * 0.05, m[1] - r * 0.35, -6, r / 70);
    pinta('#fu-leo', s);
  },
};

// ---------- 6. El correo: lo mandó hace un mes y le contestaron ----------
ESCENAS.correo = {
  html: lienzo(`<g style="filter:blur(10px)">${cuartoLeo({ led: 0.3 })}</g>${luzCuartoLeo({ led: 0.3 })}`) + `<div class="full" style="background:rgba(10,8,20,.55)"></div>`,
  fijo: `<style>
      .tel { position:absolute; left:150px; top:150px; width:780px; height:1300px; border-radius:70px; background:#101217; border:14px solid #2a2a33; box-shadow:0 30px 80px rgba(0,0,0,.7); overflow:hidden; font-family:Inter,sans-serif; color:#e9edef; }
      .tel .barra { height:130px; display:flex; align-items:center; padding:0 50px; font-weight:800; font-size:52px; border-bottom:2px solid #2a2d35; }
      .mail { margin:34px 30px 0; padding:34px 36px; border-radius:30px; background:#1c1f27; font-size:44px; line-height:1.3; }
      .mail .de { color:#9aa0aa; font-size:32px; }
      .mail .asu { font-weight:800; font-size:52px; margin:8px 0 14px; }
      .thumbs { display:flex; gap:16px; margin-top:18px; }
      .thumbs div { width:210px; height:150px; border-radius:16px; background:linear-gradient(#e0612b,#7a3aa8); display:flex; align-items:center; justify-content:center; font-size:60px; color:#fff; }
      .mail.resp { background:#2a1b22; border:4px solid #8a1f2a; }
      .mail .linea { font-family:Caveat; font-weight:700; font-size:84px; color:#fff; line-height:1.1; margin-top:14px; }
      .nuevo { display:inline-block; margin-bottom:10px; background:#e0312b; color:#fff; font-weight:800; font-size:28px; padding:6px 18px; border-radius:20px; }
    </style>
    <div class="tel"><div class="barra">✉️&nbsp; Correo</div>
      <div class="mail" id="co-m1"><div class="de">Para: scouting@clubvalmar.es · hace 1 mes</div>
        <div class="asu">El 11 de la Indepe 🏀</div>
        Mi amigo tiene 16 años. Véanlo jugar:
        <div class="thumbs" id="co-th"><div>▶</div><div>▶</div><div>▶</div></div>
        <div class="de" id="co-cu" style="margin-top:14px">videos de @el11delaindepe</div></div>
      <div class="mail resp" id="co-m2"><span class="nuevo">NUEVO</span>
        <div class="de">De: Club Valmar · hace 2 semanas</div>
        <div class="linea" id="co-l1">Queremos verlo en persona.</div>
        <div class="linea" id="co-l2">¿Cuándo es la final?</div></div>
    </div>`,
  camara: { de: { s: 1.0, x: 0, y: 0 }, a: { s: 1.05, x: 0, y: 0 } },
  update(lt, dur, t) {
    pop($('#co-m1'), t, INI.correo + 0.1);
    pop($('#co-th'), t, M.videos - 0.2);
    pop($('#co-cu'), t, M.cuenta - 0.2);
    // "sin decirte nada": el correo se apaga
    $('#co-m1').style.filter = t > M.nada - 0.2 ? 'brightness(.55)' : 'none';
    pop($('#co-m2'), t, M.contestaron - 0.3);
    escribe($('#co-l1'), t, M.queremos - 0.1, 1.1);
    escribe($('#co-l2'), t, M.final - 0.5, 0.9);
    // el teléfono tiembla un poco con la respuesta
    if (t > M.contestaron - 0.3 && t < M.contestaron + 0.1) $('#esc-correo .tel').style.transform = `translate(${Math.sin(t * 90) * 8}px,0)`;
    else $('#esc-correo .tel').style.transform = 'none';
  },
};

// ---------- 7. "Si te vas, ¿me llevas?" ----------
ESCENAS.broma = {
  html: lienzo(`<g style="filter:blur(5px)">${cuartoLeo({ led: 0.6 })}</g><g id="br-leo"></g>${luzCuartoLeo({ led: 0.6 })}`),
  camara: { claves: [[INI.broma, 1.0, 0, 0], [M.pero - 0.4, 1.06, 0, 20], foco(M.pero + 0.4, 1.6, 540, 760), foco(FIN('broma'), 1.7, 540, 740)] },
  update(lt, dur, t) {
    const r = 170, x = 540, y = 1940;
    const ríe = t < M.pero - 0.1;
    const risa = ríe ? Math.abs(Math.sin(t * 11)) * 10 : 0;
    pinta('#br-leo', SALTO.leo(x, y - risa, r, { brazoI: t > M.oye - 0.2 && t < M.pero ? 'cadera' : 'abajo', brazoD: t > M.oye - 0.2 && t < M.pero ? 'señala' : 'abajo',
      cara: ríe ? 'feliz' : 'triste', mira: ríe ? 0.6 : 0.1, miraY: ríe ? 0 : 0.5, parpadeo: parpadea(t, 6) }));
  },
};

// ---------- 8. Al día siguiente: ya hay alguien en la cancha ----------
ESCENAS.cancha = {
  html: lienzo(`${cancha({ cielo: 'atardecer' })}<g id="cn-per"></g>${luzCancha()}`),
  camara: { claves: [[INI.cancha, 1.0, 0, 0], foco(M.alguien - 0.2, 1.15, 600, 1300), foco(FIN('cancha'), 1.4, 620, 1250)] },
  update(lt, dur, t) {
    // Mauti tira solo, al fondo; tú entras por la izquierda
    const bote = Math.abs(Math.sin(t * Math.PI * 2.2));
    const mx = 640, my = 1300, mr = 52, mano = manoEn(mx, my, mr, 1.08, 1, POSE.boteD);
    let s = sombraPiso(mx, my + 4, 70) + SALTO.mauti(mx, my, mr, { brazoD: POSE.boteD, cara: 'serio', mira: -0.3, parpadeo: parpadea(t, 2) });
    s += balon(mano[0], lerp(mano[1] + mr * 0.5, my - mr * 0.5, bote), mr * 0.55, t * 200);
    const entra = ease.outCubic(clamp((t - INI.cancha) / 1.6));
    s += sombraPiso(lerp(-150, 190, entra), 1905, 150) + SALTO.tu(lerp(-150, 190, entra), 1900, 130, { cara: t > M.alguien - 0.3 ? 'alerta' : 'normal', mira: 0.7, parpadeo: parpadea(t, 1) });
    pinta('#cn-per', s);
  },
};

// ---------- 9. Mauti. Sin su equipo. Solo. ----------
ESCENAS.mauti = {
  html: lienzo(`${cancha({ cielo: 'atardecer' })}<g id="ma-per"></g>${luzCancha()}`),
  camara: { de: { s: 1.0, x: 0, y: 0 }, a: { s: 1.15, x: 0, y: -40 } },
  update(lt, dur, t) {
    const bote = Math.abs(Math.sin(t * Math.PI * 2.0));
    const x = 560, y = 1820, r = 125, mano = manoEn(x, y, r, 1.08, 1, POSE.boteD);
    const deja = t > M.equipo + 0.6;    // atrapa el balón y se queda viéndote
    let s = sombraPiso(x, y + 4, 170) + SALTO.mauti(x, y, r, { brazoD: deja ? 'abajo' : POSE.boteD, balon: deja ? 'der' : undefined, cara: 'serio', mira: -0.5, parpadeo: parpadea(t, 3) });
    if (!deja) s += balon(mano[0], lerp(mano[1] + r * 0.5, y - r * 0.4, bote), r * 0.55, t * 200);
    pinta('#ma-per', s);
  },
};

// ---------- 10. "Ferrer no vino por ti. Vino por mí." ----------
ESCENAS.ferrer = {
  html: lienzo(`${cancha({ cielo: 'atardecer' })}<g id="fe-per"></g>${luzCancha()}`),
  fijo: tarjetaESP('fe-tar', 230),
  camara: { claves: [[INI.ferrer, 1.1, 0, -100], [M.mi - 0.3, 1.15, 0, -120], foco(M.mi + 0.1, 1.6, 760, 1180), foco(FIN('ferrer'), 1.7, 760, 1160)] },
  update(lt, dur, t) {
    const habla = Math.floor(t * 6) % 2 && !(t > M.ti + 0.4 && t < M.mi - 0.6);
    let s = sombraPiso(310, 1960, 140) + SALTO.tu(310, 1950, 115, { cara: t > M.ti - 0.2 ? 'alerta' : 'serio', mira: 0.6, parpadeo: parpadea(t, 1) });
    s += sombraPiso(760, 1960, 140) + SALTO.mauti(760, 1950, 118, { balon: 'izq', brazoD: t > M.mi - 0.3 ? 'pecho' : 'abajo',
      cara: t > M.prometieron - 0.2 ? 'enojado' : habla ? 'habla' : 'serio', mira: -0.6, parpadeo: parpadea(t, 5) });
    pinta('#fe-per', s);
    // la tarjeta de Ferrer arriba; con "vino por mí" se va
    pop($('#fe-tar'), t, INI.ferrer + 0.1);
    if (t > M.mi - 0.5) $('#fe-tar').style.opacity = clamp(1 - (t - M.mi + 0.5) / 0.3);
  },
};

// ---------- 11. El reto: te avienta el balón al pecho ----------
ESCENAS.reto = {
  html: lienzo(`${cancha({ cielo: 'atardecer' })}<g id="rt-per"></g>${luzCancha()}`),
  fijo: `<div class="onomato" id="rt-pum" style="top:640px;left:90px;font-size:180px;color:#ffcf5a">¡PUM!</div>
    <div class="full" id="rt-osc" style="background:linear-gradient(rgba(10,8,20,.75),rgba(10,8,20,0) 32%);opacity:0"></div>
    <div class="titulo-serie" id="rt-1v1" style="top:200px;font-size:170px;color:#ffcf5a">1 VS 1<small id="rt-11" style="font-size:110px;letter-spacing:8px;color:#fff;-webkit-text-stroke:6px #1b1420;paint-order:stroke fill">A 11</small></div>`,
  camara: { claves: [[INI.reto, 1.1, 0, -100], [ATRAPA, 1.15, 0, -100], foco(ATRAPA + 0.3, 1.3, 400, 1200), [M.uno - 0.1, 1.05, 0, -40], [FIN('reto'), 1.1, 0, -60]] },
  update(lt, dur, t) {
    const tx = 310, ty = 1950, tr = 115, mx = 760, my = 1950, mr = 118;
    const vuela = clamp((t - LANZA) / (ATRAPA - LANZA));
    const tuya = t >= ATRAPA;
    let s = sombraPiso(tx, ty + 10, 140) + SALTO.tu(tx, ty, tr, { brazoI: tuya ? POSE.recibeI : 'abajo', brazoD: tuya ? POSE.recibeD : 'abajo',
      cara: t > M.lleva - 0.2 ? 'serio' : tuya ? 'alerta' : 'serio', mira: 0.6, parpadeo: parpadea(t, 1) });
    s += sombraPiso(mx, my + 10, 140) + SALTO.mauti(mx, my, mr, { brazoI: t < LANZA + 0.2 ? POSE.recibeI : 'abajo', brazoD: t < LANZA + 0.2 ? POSE.recibeD : 'cadera',
      cara: t > M.uno - 0.2 ? 'enojado' : 'serio', mira: -0.6, parpadeo: parpadea(t, 5) });
    const de = manoEn(mx, my, mr, 1.08, 1, POSE.recibeD), a = manoEn(tx, ty, tr, 1.1, 1, POSE.recibeD);
    if (t < LANZA) s += balon(de[0] - mr * 0.3, de[1] - mr * 0.1, mr * 0.55, 0);
    else if (!tuya) s += balon(lerp(de[0], a[0], vuela), lerp(de[1], a[1], vuela) - Math.sin(vuela * Math.PI) * 40, mr * 0.55, t * 700);
    else s += balon(a[0] - tr * 0.3, a[1] - tr * 0.1, tr * 0.55, 0);
    pinta('#rt-per', s);
    onomato($('#rt-pum'), t, ATRAPA);
    sacude('reto', t, ATRAPA, 0.35, 16);
    pop($('#rt-1v1'), t, M.uno - 0.15);
    $('#rt-osc').style.opacity = clamp((t - M.uno + 0.15) / 0.3);
    $('#rt-11').style.opacity = clamp((t - M.once + 0.15) / 0.2);
  },
};

// ---------- 12. Leo ya está grabando ----------
ESCENAS.graba = {
  html: lienzo(`${cancha({ cielo: 'atardecer', aro: 'no' })}${malla(0, 1080, 1000, 1700)}<g id="gb-per"></g>${luzCancha()}`),
  fijo: `<div id="gb-rec" style="position:absolute;top:200px;left:80px;font:800 76px Inter,sans-serif;color:#fff;text-shadow:0 3px 12px #000"><span style="color:#ff3b30">●</span> REC</div>`,
  camara: { de: { s: 1.3, x: 120, y: 0 }, a: { s: 1.42, x: 160, y: -20 } },
  update(lt, dur, t) {
    const m = manoEn(330, 1650, 100, 0.96, 1, POSE.celularD);
    pinta('#gb-per', sombraPiso(330, 1655, 110) + SALTO.leo(330, 1650, 100, { brazoD: POSE.celularD, cara: 'serio', mira: 0.6, parpadeo: parpadea(t, 3) }) +
      `<rect x="${m[0] - 40}" y="${m[1] - 110}" width="80" height="140" rx="12" fill="#14101e" stroke="${LINEA}" stroke-width="5"/><rect x="${m[0] - 30}" y="${m[1] - 98}" width="60" height="112" rx="6" fill="#ff5050"/><circle cx="${m[0]}" cy="${m[1] - 42}" r="12" fill="#fff"/>`);
    $('#gb-rec').style.opacity = Math.floor(t * 2.5) % 2 ? 1 : 0.35;
  },
};

// ---------- 13. Decisión: ¿aceptas el reto? ----------
ESCENAS.decide = {
  html: lienzo(`${cancha({ cielo: 'noche', lamparas: true })}${luzCancha('noche')}`) + `<div class="full" style="background:rgba(10,8,20,.55)"></div>`,
  fijo: `<div class="decide-tit" id="de-tit" style="font-size:120px;top:240px">¿ACEPTAS<br>EL RETO?</div>
    <div class="opcion" id="de-a" style="top:640px;font-size:96px"><span class="emo">🔥</span><span class="txt">SÍ</span></div>
    <div class="opcion" id="de-b" style="top:940px;font-size:64px"><span class="emo">🧊</span><span class="txt">NO, NO TENGO NADA QUE PROBAR</span></div>
    <div class="decide-com" id="de-com">COMENTA <span class="emo">🔥</span> O <span class="emo">🧊</span></div>
    <div class="decide-pie" id="de-pie" style="font-size:56px">GANA LO QUE MÁS COMENTEN · PARTE 3 →</div>`,
  camara: { de: { s: 1.0, x: 0, y: 0 }, a: { s: 1.08, x: 0, y: 0 } },
  update(lt, dur, t) {
    pop($('#de-tit'), t, INI.decide);
    pop($('#de-a'), t, M.si - 0.1);
    pop($('#de-b'), t, M.probar - 0.4);
    pop($('#de-com'), t, M.comenta - 0.1);
    pop($('#de-pie'), t, M.comenta + 0.4);
  },
};

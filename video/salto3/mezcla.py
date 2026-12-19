"""Mezcla el audio de "El salto", parte 3 (Uno contra uno): voz de Pablo, golpe del voto, viento de la cancha,
botes, la red en cada canasta, ritmo que acelera en la remontada, latidos, campanita del recuerdo del abuelo,
el aro y el rebote, el amago y el rechinido, el pie y el crac del tobillo, pasos de Roberto, tono triste de la
cicatriz y la campanita de la decisión.

Uso: python3 -I mezcla.py tl.js ../audio/salto3/narracion.mp3 salida.m4a
"""
import json
import subprocess
import sys

FX = 0.42   # volumen de todos los efectos (medido: así quedan unos 10 dB debajo de la voz)


def lee_tl(ruta):
    texto = open(ruta).read()
    return json.loads(texto[texto.index("{"): texto.rindex("}") + 1])


def main(tl_js, voz, salida):
    tl = lee_tl(tl_js)
    m = tl["marcas"]
    ini = {e["id"]: e["inicio"] for e in tl["escenas"]}
    dur = tl["duracion"]
    # Igual que en escenas.js
    entra = ini["entra"] + 0.25
    vuelo = 0.7
    tiros_mauti = [m["m30"], m["m62"], m["m83"]]
    tiros_tu = [m["adentro"], m["m86"], m["m99"], m["m1010"]]

    f = []

    def add(nombre, src, t0):
        f.append((nombre, src, t0))

    def golpes(nombre, t0, t1, periodo, vol, f0=95, fase=0.0):
        """Botes del balón: un golpe grave cada periodo, empezando en t0 + fase."""
        d = t1 - t0
        add(nombre, f"aevalsrc='{vol}*sin(2*PI*{f0}*t)*exp(-32*mod(t+{periodo - fase:.3f},{periodo}))"
                    f"+{vol * 0.4}*(2*random(0)-1)*exp(-80*mod(t+{periodo - fase:.3f},{periodo}))':s=44100:d={d:.3f},lowpass=f=900", t0)

    def ritmo(nombre, t0, t1, vol, bpm=92):
        d = t1 - t0
        b = 60 / bpm
        add(nombre, f"aevalsrc='{vol}*sin(2*PI*55*t)*exp(-18*mod(t,{b:.4f}))+{vol * 0.25}*(2*random(0)-1)*exp(-60*mod(t+{b / 2:.4f},{b:.4f}))':s=44100:d={d:.3f},"
                    f"afade=t=in:d=0.8,afade=t=out:st={d - 0.5:.2f}:d=0.5", t0)

    red = "anoisesrc=color=white:amplitude=0.8:d=0.45,highpass=f=3000,volume='0.3*exp(-6*t)':eval=frame"
    boom = "aevalsrc='0.6*sin(2*PI*(40+50*exp(-8*t))*t)*exp(-2.2*t)':s=44100:d=2.0"

    # 1. Voto
    add("boom0", boom, 0.0)
    add("ding0", "aevalsrc='0.06*(sin(2*PI*880*t)+sin(2*PI*1320*t))*exp(-3*t)':s=44100:d=1.4", 0.15)
    # 2. Viento de la cancha todo el partido
    d = ini["decide"] - ini["reglas"]
    add("viento", f"anoisesrc=color=brown:amplitude=0.6:d={d:.3f},lowpass=f=500,volume='0.07+0.03*sin(2*PI*0.2*t)':eval=frame,afade=t=in:d=0.8,afade=t=out:st={d - 0.5:.2f}:d=0.5", ini["reglas"])
    add("uno", boom, m["once"] - 0.15)
    # 3. Mauti anota: botes, ritmo, la red en cada tiro
    golpes("bote1", ini["mauti"], ini["silencio"] - 0.2, 1 / 2.4, 0.2, fase=(-ini["mauti"]) % (1 / 2.4))
    ritmo("beat1", ini["mauti"], ini["silencio"], 0.09, bpm=100)
    for i, t0 in enumerate(tiros_mauti):
        add(f"redm{i}", red, t0 - 0.05)
    # 4. Nadie habla: solo un zumbido grave
    d = ini["vuelta"] - ini["silencio"]
    add("dron", f"aevalsrc='0.05*sin(2*PI*48*t)+0.03*sin(2*PI*72.5*t)':s=44100:d={d:.3f},afade=t=in:d=0.5,afade=t=out:st={d - 0.4:.2f}:d=0.4", ini["silencio"])
    # 5. Ves la cancha: latidos, campanita del recuerdo; luego tiro, aro, rebote, adentro y la remontada
    d = m["tiro"] - ini["vuelta"]
    add("lat", f"aevalsrc='0.16*sin(2*PI*52*t)*(exp(-28*mod(t,0.85))+0.7*exp(-28*mod(t+0.62,0.85)))':s=44100:d={d:.3f},lowpass=f=180,afade=t=out:st={d - 0.4:.2f}:d=0.4", ini["vuelta"])
    add("recuerdo", "aevalsrc='0.05*(sin(2*PI*660*t)+sin(2*PI*990*t)+sin(2*PI*1320*t))*exp(-1.5*t)':s=44100:d=2.5", m["abuelo"] - 0.6)
    add("aro", "aevalsrc='0.35*sin(2*PI*520*t)*exp(-9*t)+0.2*sin(2*PI*1370*t)*exp(-12*t)':s=44100:d=0.6", m["tiro"] + 0.19)
    add("rebote", "aevalsrc='0.4*sin(2*PI*90*t)*exp(-30*t)':s=44100:d=0.3,lowpass=f=900", m["rebote"] - 0.2)
    for i, t0 in enumerate(tiros_tu):
        add(f"redt{i}", red, t0 - 0.05)
    ritmo("beat2", m["tiro"] - 0.35, ini["entra"], 0.1, bpm=112)
    # 6. Bola de juego: golpe, botes, aire del amago, rechinido al entrar
    add("bola", boom, ini["bola"])
    golpes("bote2", ini["bola"] + 1.5, m["amagas"] - 0.1, 1 / 2.2, 0.22, fase=(-(ini["bola"] + 1.5)) % (1 / 2.2))
    add("amago", "anoisesrc=color=white:amplitude=0.5:d=0.5,bandpass=f=2000:width_type=h:w=1500,volume='0.06*sin(PI*t/0.5)':eval=frame", m["brinca"] - 0.3)
    add("rechina", "aevalsrc='0.25*sin(2*PI*2400*t)*exp(-14*t)':s=44100:d=0.35", m["abajo"] - 0.2)
    # 7. Entra: la red y un silencio
    add("red11", red, entra - 0.05)
    # 8. El pie: golpe sordo y el crac
    add("pie", "aevalsrc='0.8*sin(2*PI*(60+60*exp(-20*t))*t)*exp(-8*t)+0.3*(2*random(0)-1)*exp(-40*t)':s=44100:d=0.6,lowpass=f=1200", m["pie"] - 0.05)
    add("crac", "aevalsrc='0.9*(2*random(0)-1)*exp(-35*t)+0.5*sin(2*PI*(45+60*exp(-10*t))*t)*exp(-3*t)':s=44100:d=1.5", m["truena"] - 0.1)
    # 9. Ganaste: nota baja larga
    d = ini["roberto"] - ini["ganaste"]
    add("ganaste", f"aevalsrc='0.06*sin(2*PI*98*t)+0.04*sin(2*PI*147*t)':s=44100:d={d:.3f},afade=t=in:d=0.6,afade=t=out:st={d - 0.8:.2f}:d=0.8", ini["ganaste"])
    # 10. Roberto: pasos
    golpes("pasos", ini["roberto"], ini["cicatriz"] - 0.2, 1 / 1.9, 0.12, f0=70)
    # 11. La cicatriz: tono triste y latidos lentos
    d = ini["decide"] - ini["cicatriz"]
    add("triste", f"aevalsrc='0.045*sin(2*PI*110*t)*(0.6+0.4*sin(2*PI*0.4*t))+0.03*sin(2*PI*131*t)':s=44100:d={d:.3f},afade=t=in:d=1,afade=t=out:st={d - 0.8:.2f}:d=0.8", ini["cicatriz"])
    d = ini["baja"] - m["enorme"] + 0.3
    add("lat2", f"aevalsrc='0.16*sin(2*PI*52*t)*(exp(-28*mod(t,1.1))+0.7*exp(-28*mod(t+0.8,1.1)))':s=44100:d={d:.3f},lowpass=f=180,afade=t=out:st={d - 0.4:.2f}:d=0.4", m["enorme"] - 0.3)
    # 12. Decisión
    add("ding", "aevalsrc='0.06*(sin(2*PI*880*t)+sin(2*PI*1320*t))*exp(-3*t)':s=44100:d=1.6", ini["decide"])
    add("fin", "aevalsrc='0.8*sin(2*PI*(45+40*exp(-9*t))*t)*exp(-2.4*t)':s=44100:d=2", m["comenta"] - 0.1)

    filtros = [f"[0:a]adelay={int(tl['intro'] * 1000)}:all=1[voz]"]
    etiquetas = ["[voz]"]
    for nombre, src, t0 in f:
        filtros.append(f"{src},volume={FX},adelay={int(t0 * 1000)}:all=1[{nombre}]")
        etiquetas.append(f"[{nombre}]")
    filtros.append(f"{''.join(etiquetas)}amix=inputs={len(etiquetas)}:normalize=0:duration=longest,"
                   f"asetpts=N/SR/TB,apad=whole_dur={dur},atrim=0:{dur},loudnorm=I=-14:TP=-1.5:LRA=11[out]")
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", voz, "-filter_complex", ";".join(filtros),
                    "-map", "[out]", "-ar", "44100", "-c:a", "aac", "-b:a", "192k", salida], check=True)
    print("Audio listo:", salida)


if __name__ == "__main__":
    main(*sys.argv[1:4])

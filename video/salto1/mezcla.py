"""Mezcla el audio de "El salto", parte 1 (Dos ofertas): voz de Pablo, golpe del congelado, latidos del gancho,
cinta que rebobina, público de la cancha, botes del balón, ritmo suave, tic del reloj, silencio del tiro, la red,
el grito de la gente, "pop" de las tarjetas, zumbido del refri y la campanita de la decisión.

Uso: python3 -I mezcla.py tl.js ../audio/salto1/narracion.mp3 salida.m4a
"""
import json
import subprocess
import sys


def lee_tl(ruta):
    texto = open(ruta).read()
    return json.loads(texto[texto.index("{"): texto.rindex("}") + 1])


def main(tl_js, voz, salida):
    tl = lee_tl(tl_js)
    m = tl["marcas"]
    ini = {e["id"]: e["inicio"] for e in tl["escenas"]}
    dur = tl["duracion"]
    # Igual que en escenas.js
    rebobina = m["firmar"] + 1.25
    tiro = m["tiras"] + 0.1
    entra = ini["entra"] + 0.35

    f = []

    def add(nombre, src, t0):
        f.append((nombre, src, t0))

    def golpes(nombre, t0, t1, periodo, vol, f0=95, fase=0.0):
        """Botes del balón: un golpe grave cada periodo, empezando en t0 + fase."""
        d = t1 - t0
        add(nombre, f"aevalsrc='{vol}*sin(2*PI*{f0}*t)*exp(-32*mod(t+{periodo - fase:.3f},{periodo}))"
                    f"+{vol * 0.4}*(2*random(0)-1)*exp(-80*mod(t+{periodo - fase:.3f},{periodo}))':s=44100:d={d:.3f},lowpass=f=900", t0)

    # 1. Gancho: golpe del congelado, latidos bajo la voz, cinta que rebobina
    add("boom", "aevalsrc='0.45*sin(2*PI*(40+50*exp(-8*t))*t)*exp(-2.2*t)':s=44100:d=2.5", 0.0)
    d_lat = rebobina - 0.3
    add("lat", f"aevalsrc='0.16*sin(2*PI*52*t)*(exp(-28*mod(t,0.9))+0.7*exp(-28*mod(t+0.68,0.9)))':s=44100:d={d_lat:.3f},"
               f"lowpass=f=180,afade=t=out:st={d_lat - 0.4:.2f}:d=0.4", 0.3)
    d_rw = ini["torneo"] - rebobina
    add("rew", f"aevalsrc='0.08*sin(2*PI*(300+1400*t/{d_rw:.2f})*t)*(0.6+0.4*sin(2*PI*31*t))+0.05*(2*random(0)-1)':s=44100:d={d_rw:.3f},"
               f"highpass=f=250,afade=t=in:d=0.1,afade=t=out:st={d_rw - 0.15:.2f}:d=0.15", rebobina)
    # 2. Público: murmullo de la cancha, que se calla en el tiro y explota cuando entra
    d_pub = tiro - ini["torneo"]
    add("pub1", f"anoisesrc=color=pink:amplitude=0.8:d={d_pub:.3f},bandpass=f=900:width_type=h:w=1400,"
                f"volume='0.045+0.02*sin(2*PI*0.3*t)':eval=frame,afade=t=in:d=0.6,afade=t=out:st={d_pub - 0.5:.2f}:d=0.5", ini["torneo"])
    d_grito = ini["mesa"] - entra
    add("grito", f"anoisesrc=color=pink:amplitude=0.9:d={d_grito:.3f},bandpass=f=1100:width_type=h:w=1800,"
                 f"volume='0.07+0.3*exp(-(t-0.4)*(t-0.4)*0.5)':eval=frame,afade=t=in:d=0.15,afade=t=out:st={d_grito - 0.8:.2f}:d=0.8", entra)
    # 3. Botes del balón: en el torneo y en la jugada (los mismos ritmos que escenas.js)
    golpes("bote1", ini["torneo"], ini["leo"], 1 / 2.2, 0.2, fase=(-ini["torneo"]) % (1 / 2.2))
    golpes("bote2", ini["jugada"] + 0.5, m["frenas"], 1 / 2.4, 0.26, fase=(-0.5) % (1 / 2.4))
    add("pase", "aevalsrc='0.5*(2*random(0)-1)*exp(-25*t)':s=44100:d=0.3,bandpass=f=400:width_type=h:w=500", ini["jugada"] + 0.48)
    add("frena", "aevalsrc='0.3*sin(2*PI*2400*t)*exp(-14*t)':s=44100:d=0.35", m["frenas"] - 0.05)   # rechinido del tenis
    # 4. Ritmo suave (bombo y platillo) desde el torneo hasta el tiro, y otra vez con los scouts
    def ritmo(nombre, t0, t1, vol):
        d = t1 - t0
        b = 60 / 92
        add(nombre, f"aevalsrc='{vol}*sin(2*PI*55*t)*exp(-18*mod(t,{b:.4f}))+{vol * 0.25}*(2*random(0)-1)*exp(-60*mod(t+{b / 2:.4f},{b:.4f}))':s=44100:d={d:.3f},"
                    f"afade=t=in:d=0.8,afade=t=out:st={d - 0.8:.2f}:d=0.8", t0)
    ritmo("beat1", ini["torneo"], ini["reloj"], 0.1)
    ritmo("beat2", ini["scouts"] + 0.4, ini["roberto"], 0.08)
    # 5. Reloj: tic cada segundo
    d_rel = ini["jugada"] - ini["reloj"]
    add("tic", f"aevalsrc='0.15*sin(2*PI*1800*t)*exp(-90*mod(t,1))':s=44100:d={d_rel:.3f}", ini["reloj"])
    add("lat2", f"aevalsrc='0.16*sin(2*PI*52*t)*(exp(-28*mod(t,0.7))+0.7*exp(-28*mod(t+0.5,0.7)))':s=44100:d={entra - ini['reloj']:.3f},lowpass=f=180,"
                f"afade=t=out:st={entra - ini['reloj'] - 0.3:.2f}:d=0.3", ini["reloj"])
    # 6. El tiro: aire del balón, silencio, la red
    add("aire", "anoisesrc=color=white:amplitude=0.5:d=1.6,bandpass=f=2500:width_type=h:w=2000,volume='0.05*sin(PI*t/1.6)':eval=frame", tiro)
    add("red", "anoisesrc=color=white:amplitude=0.8:d=0.45,highpass=f=3000,volume='0.35*exp(-6*t)':eval=frame", entra - 0.05)
    # 7. Tarjetas: pop
    pop = "aevalsrc='0.35*sin(2*PI*(700+500*exp(-30*t))*t)*exp(-22*t)':s=44100:d=0.3"
    for i, t0 in enumerate([m["texas"] - 0.5, m["espana"] - 0.5, m["beca"] - 0.6, m["valmar"] - 1.2]):
        add(f"pop{i}", pop, t0)
    # 8. Roberto: golpe sordo y el silbato que cae
    add("golpe", "aevalsrc='0.8*sin(2*PI*(42+40*exp(-9*t))*t)*exp(-2.6*t)':s=44100:d=1.8", m["color"] - 0.4)
    add("silb", "aevalsrc='0.25*sin(2*PI*1300*t)*exp(-12*t)':s=44100:d=0.4", m["color"] + 0.6)
    # 9. Cocina: zumbido del refri
    d_coc = ini["decide"] - ini["mesa"]
    add("refri", f"aevalsrc='0.05*sin(2*PI*60*t)+0.03*sin(2*PI*120*t)':s=44100:d={d_coc:.3f},afade=t=in:d=0.4,afade=t=out:st={d_coc - 0.4:.2f}:d=0.4", ini["mesa"])
    # 10. Decisión: campanita y bombo final
    add("ding", "aevalsrc='0.06*(sin(2*PI*880*t)+sin(2*PI*1320*t))*exp(-3*t)':s=44100:d=1.6", ini["decide"])
    add("fin", "aevalsrc='0.8*sin(2*PI*(45+40*exp(-9*t))*t)*exp(-2.4*t)':s=44100:d=2", m["comenta"] - 0.1)

    filtros = [f"[0:a]adelay={int(tl['intro'] * 1000)}:all=1[voz]"]
    etiquetas = ["[voz]"]
    for nombre, src, t0 in f:
        filtros.append(f"{src},adelay={int(t0 * 1000)}:all=1[{nombre}]")
        etiquetas.append(f"[{nombre}]")
    filtros.append(f"{''.join(etiquetas)}amix=inputs={len(etiquetas)}:normalize=0:duration=longest,"
                   f"asetpts=N/SR/TB,apad=whole_dur={dur},atrim=0:{dur},loudnorm=I=-14:TP=-1.5:LRA=11[out]")
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", voz, "-filter_complex", ";".join(filtros),
                    "-map", "[out]", "-ar", "44100", "-c:a", "aac", "-b:a", "192k", salida], check=True)
    print("Audio listo:", salida)


if __name__ == "__main__":
    main(*sys.argv[1:4])

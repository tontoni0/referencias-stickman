"""Mezcla el audio de "El salto", parte 2 (El video): voz de Pablo, golpe del voto, grillos y toquidos en la ventana,
resortes de la cama, zumbido y latidos cuando Leo se calla, notificación del correo, viento y botes en la cancha,
ritmo suave, el balonazo al pecho, bip de REC y la campanita de la decisión.

Uso: python3 -I mezcla.py tl.js ../audio/salto2/narracion.mp3 salida.m4a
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
    lanza = m["pecho"] - 0.75
    atrapa = m["pecho"] - 0.05

    f = []

    def add(nombre, src, t0):
        f.append((nombre, src, t0))

    def golpes(nombre, t0, t1, periodo, vol, f0=95, fase=0.0):
        """Golpes graves cada periodo, empezando en t0 + fase (botes del balón, resortes de la cama)."""
        d = t1 - t0
        add(nombre, f"aevalsrc='{vol}*sin(2*PI*{f0}*t)*exp(-32*mod(t+{periodo - fase:.3f},{periodo}))"
                    f"+{vol * 0.4}*(2*random(0)-1)*exp(-80*mod(t+{periodo - fase:.3f},{periodo}))':s=44100:d={d:.3f},lowpass=f=900", t0)

    def ritmo(nombre, t0, t1, vol):
        d = t1 - t0
        b = 60 / 92
        add(nombre, f"aevalsrc='{vol}*sin(2*PI*55*t)*exp(-18*mod(t,{b:.4f}))+{vol * 0.25}*(2*random(0)-1)*exp(-60*mod(t+{b / 2:.4f},{b:.4f}))':s=44100:d={d:.3f},"
                    f"afade=t=in:d=0.8,afade=t=out:st={d - 0.8:.2f}:d=0.8", t0)

    def tramo(a, b):
        return b - a

    # 1. Voto: golpe y campanita
    add("boom", "aevalsrc='0.45*sin(2*PI*(40+50*exp(-8*t))*t)*exp(-2.2*t)':s=44100:d=2.0", 0.0)
    add("ding0", "aevalsrc='0.06*(sin(2*PI*880*t)+sin(2*PI*1320*t))*exp(-3*t)':s=44100:d=1.4", 0.15)
    # 2. Noche afuera de la casa de Leo: grillos y tres toquidos en la ventana
    d = tramo(ini["ventana"], ini["grita"])
    add("grillos", f"aevalsrc='0.025*sin(2*PI*4200*t)*(0.5+0.5*sin(2*PI*28*t))*lt(mod(t,0.9),0.35)':s=44100:d={d:.3f},afade=t=in:d=0.5,afade=t=out:st={d - 0.3:.2f}:d=0.3", ini["ventana"])
    for i, dt in enumerate([-0.15, 0.08, 0.31]):
        add(f"toc{i}", "aevalsrc='0.5*(2*random(0)-1)*exp(-60*t)+0.3*sin(2*PI*1100*t)*exp(-50*t)':s=44100:d=0.15,bandpass=f=1500:width_type=h:w=1500", m["tocas"] + dt)
    # 3. Leo brinca: resortes de la cama (aterriza cada 1/2.4 s, como en escenas.js)
    golpes("cama", ini["grita"], ini["callado"] + 0.3, 1 / 2.4, 0.22, f0=70)
    add("resorte", f"aevalsrc='0.05*sin(2*PI*(380+120*sin(2*PI*2.4*t))*t)':s=44100:d={tramo(ini['grita'], ini['callado']):.3f},afade=t=out:st={tramo(ini['grita'], ini['callado']) - 0.2:.2f}:d=0.2", ini["grita"])
    # 4. Se queda callado: zumbido grave que sube y latidos hasta el correo
    d = tramo(ini["callado"], ini["correo"])
    add("dron", f"aevalsrc='0.05*sin(2*PI*48*t)+0.03*sin(2*PI*72.5*t)':s=44100:d={d:.3f},volume='min(1,t/3)':eval=frame,afade=t=out:st={d - 0.6:.2f}:d=0.6", ini["callado"])
    d = tramo(ini["fuiyo"], ini["correo"])
    add("lat", f"aevalsrc='0.16*sin(2*PI*52*t)*(exp(-28*mod(t,0.85))+0.7*exp(-28*mod(t+0.62,0.85)))':s=44100:d={d:.3f},lowpass=f=180,afade=t=out:st={d - 0.4:.2f}:d=0.4", ini["fuiyo"])
    add("fui", "aevalsrc='0.7*sin(2*PI*(42+40*exp(-9*t))*t)*exp(-2.6*t)':s=44100:d=1.8", m["fui"] - 0.1)
    # 5. El correo: pops de los videos y notificación de la respuesta
    pop = "aevalsrc='0.3*sin(2*PI*(700+500*exp(-30*t))*t)*exp(-22*t)':s=44100:d=0.3"
    for i, t0 in enumerate([ini["correo"] + 0.1, m["videos"] - 0.2, m["cuenta"] - 0.2]):
        add(f"pop{i}", pop, t0)
    add("noti", "aevalsrc='0.12*sin(2*PI*1320*t)*exp(-9*t)+0.12*sin(2*PI*1760*(t-0.12))*exp(-9*(t-0.12))*gt(t,0.12)':s=44100:d=0.8", m["contestaron"] - 0.3)
    d = tramo(m["nada"], ini["broma"])
    add("tension", f"aevalsrc='0.035*sin(2*PI*110*t)*(0.6+0.4*sin(2*PI*0.5*t))+0.025*sin(2*PI*165*t)':s=44100:d={d:.3f},afade=t=in:d=1,afade=t=out:st={d - 0.8:.2f}:d=0.8", m["nada"])
    # 6. La broma: nota baja cuando deja de reírse
    add("pero", "aevalsrc='0.08*sin(2*PI*98*t)*exp(-0.8*t)':s=44100:d=2.0", m["pero"] - 0.1)
    # 7. Cancha al día siguiente: viento, botes de Mauti y ritmo hasta el reto
    d = tramo(ini["cancha"], ini["decide"])
    add("viento", f"anoisesrc=color=brown:amplitude=0.6:d={d:.3f},lowpass=f=500,volume='0.08+0.03*sin(2*PI*0.2*t)':eval=frame,afade=t=in:d=0.8,afade=t=out:st={d - 0.5:.2f}:d=0.5", ini["cancha"])
    golpes("bote1", ini["cancha"], ini["mauti"], 1 / 2.2, 0.12, fase=(-ini["cancha"]) % (1 / 2.2))
    golpes("bote2", ini["mauti"], m["equipo"] + 0.6, 1 / 2.0, 0.24, fase=(-ini["mauti"]) % (1 / 2.0))
    ritmo("beat", ini["ferrer"], ini["graba"], 0.09)
    # 8. El reto: el balón vuela y te pega en el pecho; golpe con "uno contra uno"
    add("aire", "anoisesrc=color=white:amplitude=0.5:d=0.7,bandpass=f=2500:width_type=h:w=2000,volume='0.06*sin(PI*t/0.7)':eval=frame", lanza)
    add("pum", "aevalsrc='0.9*sin(2*PI*(60+60*exp(-20*t))*t)*exp(-8*t)+0.3*(2*random(0)-1)*exp(-40*t)':s=44100:d=0.6,lowpass=f=1200", atrapa)
    add("uno", "aevalsrc='0.6*sin(2*PI*(40+50*exp(-8*t))*t)*exp(-2.2*t)':s=44100:d=2.0", m["uno"] - 0.15)
    # 9. Leo graba: bip de REC
    add("rec", "aevalsrc='0.1*sin(2*PI*1600*t)*lt(t,0.12)':s=44100:d=0.2", ini["graba"] + 0.05)
    # 10. Decisión: campanita y bombo final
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

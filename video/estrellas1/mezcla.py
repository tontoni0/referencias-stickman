"""Mezcla el audio de "Cinco estrellas", parte 1 (El pedido): voz de Alejandro, zumbido de fondo, vibración del
celular, golpe del congelado, cinta que rebobina, motor de la moto, avisos de la app, el foco que zumba en la
privada, la puerta que rechina, latidos, la seña, el tono del 911, la patrulla, la lámpara, el golpe final.

Uso: python3 -I mezcla.py tl.js ../audio/estrellas1/narracion.mp3 salida.m4a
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
    rebobina = m["nada"] + 1.2
    abre = m["abre"] + 0.1
    cierra = m["cierra"] + 0.15
    vibra = m["vibra"] + 0.35

    f = []

    def add(nombre, src, t0, vol=0.5):
        # todos los efectos a la mitad: así quedan unos 10 dB debajo de la voz
        f.append((nombre, f"{src},volume={vol}", t0))

    def zumbido(nombre, t0, t1, vol, f0=55):
        """Fondo grave que da tensión (dos senos casi iguales que laten)."""
        d = t1 - t0
        add(nombre, f"aevalsrc='{vol}*(sin(2*PI*{f0}*t)+0.7*sin(2*PI*{f0 * 1.5 + 0.7}*t)+0.4*sin(2*PI*{f0 * 2.02}*t))':s=44100:d={d:.3f},"
                    f"lowpass=f=400,afade=t=in:d=0.8,afade=t=out:st={d - 0.6:.2f}:d=0.6", t0)

    def latidos(nombre, t0, t1, vol, periodo=0.85):
        d = t1 - t0
        add(nombre, f"aevalsrc='{vol}*sin(2*PI*52*t)*(exp(-28*mod(t,{periodo}))+0.7*exp(-28*mod(t+{periodo * 0.75:.3f},{periodo})))':s=44100:d={d:.3f},"
                    f"lowpass=f=180,afade=t=in:d=0.4,afade=t=out:st={d - 0.4:.2f}:d=0.4", t0)

    def vibracion(nombre, t0, d=0.35, vol=0.22):
        add(nombre, f"aevalsrc='{vol}*sin(2*PI*150*t)*(0.6+0.4*sin(2*PI*30*t))':s=44100:d={d},afade=t=in:d=0.02,afade=t=out:st={d - 0.05}:d=0.05", t0)

    def aviso(nombre, t0, vol=0.12, f0=880):
        """El aviso de la app: dos notas cortas que suben."""
        add(nombre, f"aevalsrc='{vol}*(sin(2*PI*{f0}*t)*lt(t,0.12)+sin(2*PI*{f0 * 1.5}*t)*gte(t,0.12))*exp(-6*mod(t,0.12))':s=44100:d=0.5", t0)

    def golpe(nombre, t0, vol=0.6, d=2.2):
        add(nombre, f"aevalsrc='{vol}*sin(2*PI*(40+45*exp(-8*t))*t)*exp(-2.2*t)':s=44100:d={d}", t0)

    def puerta(nombre, t0, d, vol=0.06, sube=True):
        """Rechinido: un tono que se arrastra con aspereza."""
        a, b = (380, 620) if sube else (620, 380)
        add(nombre, f"aevalsrc='{vol}*sin(2*PI*({a}*t+({b}-{a})*t*t/(2*{d})))*(0.5+0.5*sin(2*PI*23*t))+{vol * 0.4}*(2*random(0)-1)':s=44100:d={d},"
                    f"bandpass=f=700:width_type=h:w=900,afade=t=in:d=0.1,afade=t=out:st={d - 0.15}:d=0.15", t0)

    # 1. Gancho: fondo, vibración, congelado, rebobinado
    zumbido("dron1", 0.0, rebobina, 0.05)
    vibracion("vib0", m["pedidoT"] - 0.3, 0.3)
    vibracion("vib0b", m["pedidoT"] + 0.1, 0.3)
    aviso("av0", m["pedidoT"] - 0.25)
    golpe("boom", m["nada"] + 0.35, 0.55)
    d_rw = ini["moto"] - rebobina
    add("rew", f"aevalsrc='0.08*sin(2*PI*(300+1400*t/{d_rw:.2f})*t)*(0.6+0.4*sin(2*PI*31*t))+0.05*(2*random(0)-1)':s=44100:d={d_rw:.3f},"
               f"highpass=f=250,afade=t=in:d=0.1,afade=t=out:st={d_rw - 0.15:.2f}:d=0.15", rebobina)
    # 2. Moto: motor y ciudad
    d_mo = ini["pedido"] - ini["moto"] + 0.4
    add("motor", f"aevalsrc='0.09*(sin(2*PI*68*t)+0.6*sin(2*PI*136*t)+0.3*sin(2*PI*204*t))*(0.75+0.25*sin(2*PI*11*t))+0.03*(2*random(0)-1)':s=44100:d={d_mo:.3f},"
                 f"lowpass=f=900,afade=t=in:d=0.3,afade=t=out:st={d_mo - 0.5:.2f}:d=0.5", ini["moto"])
    add("viento", f"anoisesrc=color=pink:amplitude=0.5:d={d_mo:.3f},bandpass=f=500:width_type=h:w=600,volume=0.05,afade=t=in:d=0.3,afade=t=out:st={d_mo - 0.5:.2f}:d=0.5", ini["moto"])
    # 3. Pedido: aviso, estrellas que suenan una por una, propina
    aviso("av1", ini["pedido"] + 0.05)
    for i in range(5):
        add(f"est{i}", f"aevalsrc='0.07*sin(2*PI*{1046 * 2 ** (i * 2 / 12):.1f}*t)*exp(-9*t)':s=44100:d=0.4", m["estrellas"] - 0.1 + i * 0.12)
    add("caja", "aevalsrc='0.08*(sin(2*PI*1568*t)+sin(2*PI*2093*t))*exp(-7*t)':s=44100:d=0.6", m["propina"] - 0.1)
    zumbido("dron2", ini["pedido"], ini["privada"] + 0.5, 0.035, 49)
    # 4. Privada: el foco que zumba, grillos, aviso de la nota
    d_pr = ini["puerta"] - ini["privada"]
    add("foco", f"aevalsrc='0.035*sin(2*PI*120*t)*gt(sin(2*PI*1.7*t)+sin(2*PI*0.7*t),0.2)':s=44100:d={d_pr:.3f},afade=t=in:d=0.3,afade=t=out:st={d_pr - 0.3:.2f}:d=0.3", ini["privada"])
    add("grillos1", f"aevalsrc='0.025*sin(2*PI*4200*t)*gt(sin(2*PI*14*t),0.3)*gt(sin(2*PI*0.9*t),-0.2)':s=44100:d={ini['patrulla'] - ini['privada']:.3f}", ini["privada"])
    aviso("av2", m["nota"] - 0.1, 0.1, 660)
    zumbido("dron3", ini["privada"] + 0.3, ini["auxilio"], 0.045, 46)
    # 5. Puerta: seguro, rechinido, latidos con la muchacha
    add("seguro", "aevalsrc='0.25*(2*random(0)-1)*exp(-60*t)':s=44100:d=0.15,bandpass=f=2500:width_type=h:w=2000", abre - 0.08)
    puerta("rech1", abre, 1.1)
    latidos("lat1", m["muchacha"] - 0.3, ini["auxilio"] + 0.3, 0.17, 0.8)
    # 7. La seña: tres golpecitos, uno por paso
    for i, t0 in enumerate([m["mano"], m["pulgar"], m["dedos"]]):
        add(f"paso{i}", f"aevalsrc='0.12*sin(2*PI*{220 * (1 + i * 0.25):.1f}*t)*exp(-5*t)+0.06*sin(2*PI*{330 * (1 + i * 0.25):.1f}*t)*exp(-5*t)':s=44100:d=0.9", t0)
    # 8. Auxilio: golpe y nota larga
    golpe("boom2", ini["auxilio"], 0.35)
    add("nota", "aevalsrc='0.02*(sin(2*PI*220*t)+sin(2*PI*233*t)+sin(2*PI*330*t))*exp(-0.9*t)':s=44100:d=2.6", ini["auxilio"] + 0.05)
    # 9. La puerta se cierra
    puerta("rech2", cierra, 1.2, 0.05, sube=False)
    add("clack", "aevalsrc='0.35*(2*random(0)-1)*exp(-45*t)+0.3*sin(2*PI*90*t)*exp(-14*t)':s=44100:d=0.3,lowpass=f=2500", cierra + 1.25)
    zumbido("dron4", ini["cierra"], ini["pijama"] + 0.4, 0.04, 44)
    # 10. 911: tono de llamada; la patrulla llega
    d_tono = m["veinte"] - 0.3 - ini["patrulla"]
    add("tono", f"aevalsrc='0.06*sin(2*PI*425*t)*lt(mod(t,1.6),0.8)':s=44100:d={d_tono:.3f}", ini["patrulla"] + 0.3)
    d_car = ini["vacia"] - m["veinte"]
    add("carro", f"aevalsrc='0.06*(sin(2*PI*55*t)+0.5*sin(2*PI*110*t))+0.02*(2*random(0)-1)':s=44100:d={d_car:.3f},lowpass=f=600,afade=t=in:d=0.5,afade=t=out:st={d_car - 0.6:.2f}:d=0.6", m["veinte"])
    add("sirena", "aevalsrc='0.06*sin(2*PI*(700+500*sin(2*PI*1.6*t))*t)':s=44100:d=0.9,afade=t=out:st=0.6:d=0.3", m["veinte"] + 0.6)
    # 12. La casa vacía: clic de la lámpara, golpe en "no hay nadie"
    add("clic", "aevalsrc='0.2*(2*random(0)-1)*exp(-80*t)':s=44100:d=0.1,highpass=f=1500", ini["vacia"] + 0.05)
    zumbido("dron5", ini["vacia"], ini["cuarto"], 0.05, 41)
    golpe("boom3", m["nadie"] - 0.05, 0.4)
    # 13. El policía se va; la sonrisa
    add("puertaCarro", "aevalsrc='0.3*(2*random(0)-1)*exp(-30*t)+0.25*sin(2*PI*70*t)*exp(-12*t)':s=44100:d=0.4,lowpass=f=1800", m["seva"] + 0.9)
    add("sonrisa", "aevalsrc='0.035*(sin(2*PI*1244*t)+sin(2*PI*1318*t)+sin(2*PI*1864*t))*(1-exp(-3*t))*exp(-0.6*t)':s=44100:d=2.6", m["tesonrie"] - 0.05)
    # 14. Tu cuarto: reloj y vibración (dos veces, como en escenas.js)
    d_cu = ini["pedido2"] - ini["cuarto"]
    add("tic", f"aevalsrc='0.05*sin(2*PI*2000*t)*exp(-120*mod(t,1))':s=44100:d={d_cu:.3f}", ini["cuarto"])
    vibracion("vib1", vibra)
    vibracion("vib2", vibra + 0.6)
    # 15. El pedido a tu casa: aviso, tecleo de la nota, latidos, golpe
    aviso("av3", ini["pedido2"] + 0.05)
    latidos("lat2", ini["pedido2"], ini["decide"] + 0.4, 0.16, 0.7)
    add("teclas", f"aevalsrc='0.06*(2*random(0)-1)*exp(-90*mod(t,0.075))':s=44100:d=1.6,highpass=f=2000", m["nota2"] + 0.2)
    golpe("boom4", m["toca"] + 0.55, 0.5)
    # 16. Decisión: campanita y bombo final
    add("ding", "aevalsrc='0.06*(sin(2*PI*880*t)+sin(2*PI*1320*t))*exp(-3*t)':s=44100:d=1.6", ini["decide"])
    zumbido("dron6", ini["decide"], dur, 0.025, 49)
    golpe("fin", m["comenta"] - 0.1, 0.6, 2.0)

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

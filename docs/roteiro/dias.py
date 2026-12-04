import sys
CSS=open('base.css').read() if False else None
def pin(p,emoji,title,sub,dx,dy,color="#171B1F",big=False,num=None):
    r=40 if big else 32
    inner=f'<text x="{p[0]}" y="{p[1]+12}" text-anchor="middle" font-size="{34 if big else 28}">{emoji}</text>' if num is None else f'<text x="{p[0]}" y="{p[1]+11}" text-anchor="middle" class="num">{num}</text>'
    fill="#fff" if num is None else "#A6293F"
    sub_t=f'<text y="32" class="ps">{sub}</text>' if sub else ''
    return f'<circle cx="{p[0]}" cy="{p[1]}" r="{r}" fill="{fill}" stroke="{color}" stroke-width="6"/>{inner}<g transform="translate({p[0]+dx},{p[1]+dy})"><text class="pt">{title}</text>{sub_t}</g>'
def box(x,y,w,t1,t2,t3,dark=True):
    bg="#171B1F" if dark else "#fff"; c2="#fff" if dark else "#171B1F"
    return f'<g transform="translate({x},{y})"><rect width="{w}" height="118" rx="18" fill="{bg}" stroke="#171B1F" stroke-width="3"/><text x="20" y="44" class="tl">{t1}</text><text x="20" y="80" class="tw" fill="{c2}">{t2}</text><text x="20" y="106" class="ts">{t3}</text></g>'
HEAD='''<!DOCTYPE html><html><head><meta charset="utf-8"><link href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,700&family=Work+Sans:wght@500;600;700&family=IBM+Plex+Mono:wght@600&display=swap" rel="stylesheet"><style>
*{box-sizing:border-box;margin:0}body{width:1080px;background:#F4F1E8;font-family:'Work Sans','Noto Color Emoji',sans-serif;color:#171B1F}
.hd{padding:56px 56px 28px;background:#A6293F;color:#fff}.k{font:600 26px 'IBM Plex Mono',monospace;letter-spacing:.12em;opacity:.85}h1{font:700 68px/1.04 Fraunces,serif;margin-top:10px}
svg text{font-family:'Work Sans','Noto Color Emoji',sans-serif}.pt{font-size:29px;font-weight:700;fill:#171B1F;paint-order:stroke;stroke:#F4F1E8;stroke-width:8px}.ps{font-size:23px;font-weight:500;fill:#3A424B;paint-order:stroke;stroke:#F4F1E8;stroke-width:8px}
.num{font:700 30px 'Work Sans',sans-serif;fill:#fff}.riv{font:italic 600 30px Fraunces,serif;fill:#4A86AE}.isl{font-size:19px;font-weight:600;fill:#7A8590}.pill{font-size:24px;font-weight:700;fill:#171B1F}
.walk{stroke:#171B1F;stroke-width:6;stroke-dasharray:4 14;stroke-linecap:round;fill:none}.walkR{stroke:#A6293F;stroke-width:8;stroke-dasharray:4 15;stroke-linecap:round;fill:none}
.lab{font-size:24px;font-weight:700;paint-order:stroke;stroke:#F4F1E8;stroke-width:8px}.tl{font:600 30px 'IBM Plex Mono',monospace;fill:#F7D96B}.tw{font-size:27px;font-weight:700;fill:#fff}.ts{font-size:20px;fill:#8D96A0}
.lg{font-size:22px;font-weight:600;fill:#3A424B}.lg2{font-size:20px;fill:#8D96A0}
.tlw{padding:30px 56px 56px;background:#FAFAF7}.st{display:grid;grid-template-columns:170px 1fr;gap:18px;padding:18px 0;border-bottom:2px solid #E6E7E0}.st:last-child{border:0}
.tm{font:600 31px 'IBM Plex Mono',monospace}.sh{font:700 34px Fraunces,serif}.sd{font-size:26px;line-height:1.4;color:#3A424B;margin-top:4px}
.hot{background:#FBEAEE;border:3px solid #A6293F;border-radius:20px;padding:20px;margin:10px -20px}.hot .tm,.hot .sh{color:#A6293F}
</style></head><body>'''
def page(kicker,title,svg_body,steps,h=950,y0=0):
    svg=f'''<svg viewBox="0 {y0} 1080 {h-y0}" width="1080" height="{h-y0}" xmlns="http://www.w3.org/2000/svg"><defs><pattern id="g" width="54" height="54" patternUnits="userSpaceOnUse"><path d="M54 0H0V54" fill="none" stroke="#EAE6DC" stroke-width="2"/></pattern>
<marker id="a" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L10 5L0 10z" fill="#171B1F"/></marker><marker id="ar" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L10 5L0 10z" fill="#A6293F"/></marker></defs>
<rect width="1080" height="{h}" fill="#F4F1E8"/><rect width="1080" height="{h}" fill="url(#g)"/>{svg_body}
<text x="24" y="{h-20}" class="lg2">Mapa esquemático · distâncias aproximadas</text></svg>'''
    tl="".join(f'<div class="st{" hot" if hot else ""}"><div class="tm">{t}</div><div><div class="sh">{a}</div><div class="sd">{b}</div></div></div>' for t,a,b,hot in steps)
    return HEAD+f'<div class="hd"><div class="k">🇫🇷 {kicker}</div><h1>{title}</h1></div>{svg}<div class="tlw">{tl}</div></body></html>'

# ---------- SÁBADO ----------
river='<polyline points="-40,560 300,600 620,650 900,700 1120,740" fill="none" stroke="#A9CFE8" stroke-width="64" stroke-linecap="round" stroke-linejoin="round"/>'
river+='<ellipse cx="580" cy="642" rx="170" ry="24" transform="rotate(8 580 642)" fill="#F4F1E8"/><ellipse cx="850" cy="692" rx="60" ry="18" transform="rotate(10 850 692)" fill="#F4F1E8"/><text x="380" y="560" class="riv">Sena</text>'
casa=(940,880); nd=(660,650); sh=(760,800); dau=(460,628); orsay=(260,800); alex=(100,580)
b=river
b+=f'<path d="M{casa[0]-38},{casa[1]-6} Q860,830 {sh[0]+40},{sh[1]+4}" class="walk" marker-end="url(#a)"/>'
b+=f'<path d="M{sh[0]-24},{sh[1]-32} Q720,720 {nd[0]+24},{nd[1]+34}" class="walk" marker-end="url(#a)"/>'
b+=f'<path d="M{nd[0]-42},{nd[1]-4} L{dau[0]+40},{dau[1]-2}" class="walk" marker-end="url(#a)"/>'
b+=f'<path d="M{dau[0]-24},{dau[1]+32} Q360,740 {orsay[0]+38},{orsay[1]-14}" class="walk" marker-end="url(#a)"/>'
b+=f'<path d="M{orsay[0]-30},{orsay[1]-24} Q150,720 {alex[0]+14},{alex[1]+38}" class="walkR" marker-end="url(#ar)"/>'
b+=f'<path d="M{alex[0]},{alex[1]-42} L{alex[0]},434" class="walk" stroke="#9C6FB0" marker-end="url(#a)"/>'
b+=pin(casa,"🏠","Casa","saída 09:30",-120,82,"#A6293F",True)
b+=pin(sh,"📚","Shakespeare & Co","livraria · FOTO",-190,82)
b+=pin(nd,"⛪","Notre-Dame + Ste-Chapelle","09:45",-90,-66,"#A6293F",True)
b+=pin(dau,"📸","Pont Neuf + Pl. Dauphine","FOTO",-40,82)
b+=pin(orsay,"🕰️","Orsay","14:00 · relógio · FOTO",50,10,"#A6293F",True)
b+=pin(alex,"🌅","Pont Alexandre III","16:50 · pôr do sol",50,-64,"#A6293F",True)
b+=box(24,310,400,"🗼 19:00","Champ de Mars","Metrô 8 Invalides → École Militaire")
b+=box(600,310,450,"🚢 21:30","Barco no Sena (reservado)","Embarque: ver bilhete · chegar 21:10")
b+='<text x="116" y="478" class="lab" fill="#9C6FB0">metrô 8</text><text x="120" y="720" class="lab" fill="#A6293F">a pé ~15 min</text>'
b+='<text x="40" y="960" class="lab">⬇ Margem esquerda = lado de casa</text>'
sab=[("09:30","Sair a pé","Casa → Shakespeare and Company (~12 min)",False),("09:45","Notre-Dame + Sainte-Chapelle","Notre-Dame grátis (reserve horário) · Sainte-Chapelle paga, ao lado",False),
("11:30","Fotos na Cité","Shakespeare & Co · Place Dauphine · Pont Neuf",False),("12:30","Almoço","Saint-Germain ou Quartier Latin",False),
("14:00","Musée d'Orsay","Grátis com reserva (40 anos) · foto no relógio gigante",True),("16:50","Pont Alexandre III","Pôr do sol com a Torre ao fundo",True),
("19:00","Champ de Mars","Jantar por perto · Torre pisca às 19:00 e 20:00",False),("21:30","Barco no Sena","Já reservado · chegar 15–20 min antes",True)]
open('sabado.html','w').write(page("SÁBADO · 05/12","Cité, Orsay, pôr do sol e barco",b,sab,1010,290))

# ---------- DOMINGO ----------
river='<polyline points="-40,900 200,840 450,770 700,700 950,630 1120,590" fill="none" stroke="#A9CFE8" stroke-width="64" stroke-linecap="round" stroke-linejoin="round"/><text x="60" y="960" class="riv">Sena</text>'
P={1:(190,834),2:(200,560),3:(470,470),4:(640,630),5:(800,600),6:(930,640),7:(950,860),8:(780,800),9:(520,750),10:(330,950)}
path=" ".join(f"{x},{y}" for x,y in P.values())
b=river+f'<polyline points="{path}" fill="none" stroke="#A6293F" stroke-width="7" stroke-dasharray="4 15" stroke-linecap="round" stroke-linejoin="round"/>'
b+='<text x="560" y="930" font-size="120" text-anchor="middle">🗼</text>'
names={1:("Pont de Bir-Hakeim","início · metrô 6",-120,-62),2:("Av. de Camoëns","mirante",-150,-58),3:("Trocadéro","de frente",-80,-58),4:("Av. de New York","muro no rio",-240,-14),
5:("Port Debilly","cais",-70,-58),6:("Passerelle","Debilly",-150,70),7:("Rue de l'Université","a mais famosa",-300,74),8:("Monttessuy","",-60,80),9:("Pont d'Iéna","",44,-40),10:("Rue de Buenos Aires","fim · RER C",-60,82)}
for k,(x,y) in P.items():
    t,s,dx,dy=names[k]; b+=pin((x,y),"",t,s,dx,dy,"#A6293F",False,num=k)
b+='<text x="40" y="420" class="lab">Margem direita (Trocadéro)</text><text x="640" y="1040" class="lab">Margem esquerda (Torre)</text>'
b+=box(640,390,410,"🚇 07:40","Casa → Bir-Hakeim","Metrô 10 → La Motte-Picquet → Metrô 6")
dom=[("07:40","Sair de casa","Metrô 10 (Cardinal Lemoine) → La Motte-Picquet → Metrô 6 → Bir-Hakeim",False),
("08:00","Os 10 pontos da Torre","Siga os números no mapa · amanhecer ~08:35 · ~3h com fotos",True),("11:15","Café / brunch","Perto do Champ de Mars",False),
("12:30","Galeries Lafayette + Printemps","Metrô 9 → Chaussée d'Antin · terraço grátis com vista da Torre",False),("15:00","Panthéon grátis","Metrô 7 direto → Place Monge · última entrada 17:15",False),
("17:00","Le Marais","Roupas · lojas abertas no domingo · a pé pela Île St-Louis",False),("19:00","Luzes de Natal","Metrô 1 → Champs-Élysées → Arco do Triunfo",False),("22:00","Dormir","Segunda: acordar 06:30 · Eurostar 09:24",True)]
open('domingo.html','w').write(page("DOMINGO · 06/12","Os 10 pontos da Torre, Panthéon e compras",b,dom,1110,370))
print("ok")

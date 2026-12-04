W,H=1080,1150
def P(lat,lon): return ((lon-2.322)/0.042*W, (48.868-lat)/0.030*H)
def pts(l): return " ".join(f"{x:.0f},{y:.0f}" for x,y in [P(a,b) for a,b in l])
seine="-40,640 200,660 420,720 620,790 800,860 1000,940 1120,1000"
casa=(700,960); jus=(890,1000); sm=(1000,860); pm=(860,760); cha=(600,600)
ver=(850,560); forum=(620,330); louvre=(290,560); monge=(720,1080)
cite=(560,770); stl=(860,880)
def c(p): return f'{p[0]:.0f}'
svg=f'''<svg viewBox="0 200 {W} {H-200}" width="{W}" height="{H-200}" xmlns="http://www.w3.org/2000/svg">
<defs><pattern id="g" width="54" height="54" patternUnits="userSpaceOnUse"><path d="M54 0H0V54" fill="none" stroke="#EAE6DC" stroke-width="2"/></pattern>
<marker id="a" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L10 5L0 10z" fill="#171B1F"/></marker>
<marker id="ar" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L10 5L0 10z" fill="#A6293F"/></marker></defs>
<rect y="200" width="{W}" height="{H}" fill="#F4F1E8"/><rect y="200" width="{W}" height="{H}" fill="url(#g)"/>
<polyline points="{seine}" fill="none" stroke="#A9CFE8" stroke-width="58" stroke-linecap="round" stroke-linejoin="round"/>
<ellipse cx="{cite[0]:.0f}" cy="{cite[1]:.0f}" rx="95" ry="24" transform="rotate(-22 {cite[0]:.0f} {cite[1]:.0f})" fill="#F4F1E8"/>
<ellipse cx="{stl[0]:.0f}" cy="{stl[1]:.0f}" rx="62" ry="18" transform="rotate(-35 {stl[0]:.0f} {stl[1]:.0f})" fill="#F4F1E8"/>
<text x="180" y="720" class="riv">Sena</text>
<text x="{cite[0]-55:.0f}" y="{cite[1]+6:.0f}" class="isl">Île de la Cité</text>
<text x="{stl[0]-40:.0f}" y="{stl[1]+40:.0f}" class="isl">Île St-Louis</text>
<!-- metrô 7 -->
<polyline points="{c(jus)},{jus[1]:.0f} {c(sm)},{sm[1]:.0f} {c(pm)},{pm[1]:.0f} {c(cha)},{cha[1]:.0f}" fill="none" stroke="#F3A4BA" stroke-width="16" stroke-linecap="round" stroke-linejoin="round"/>
<g transform="translate(720,730)"><rect width="196" height="48" rx="24" fill="#F3A4BA"/><text x="98" y="33" class="pill" text-anchor="middle">🚇 Metrô 7</text></g>
<!-- a pé casa→jussieu -->
<line x1="{c(casa)}" y1="{casa[1]:.0f}" x2="{c(jus)}" y2="{jus[1]:.0f}" class="walk"/>
<!-- a pé chatelet→verrerie -->
<line x1="{c(cha)}" y1="{cha[1]:.0f}" x2="{ver[0]-20:.0f}" y2="{ver[1]:.0f}" class="walk" marker-end="url(#a)"/>
<!-- decisão: verrerie→louvre (A) e verrerie→forum (B) -->
<path d="M{ver[0]-40:.0f},{ver[1]+4:.0f} C700,520 480,500 {louvre[0]+44:.0f},{louvre[1]:.0f}" class="walkA" marker-end="url(#ar)"/>
<path d="M{ver[0]-18:.0f},{ver[1]-36:.0f} Q760,420 {forum[0]+40:.0f},{forum[1]+10:.0f}" class="walkB" marker-end="url(#a)"/>
<!-- Trocadéro saindo pela esquerda -->
<path d="M{louvre[0]-40:.0f},{louvre[1]:.0f} Q120,520 120,372" fill="none" stroke="#C9B53A" stroke-width="14" stroke-linecap="round" stroke-dasharray="2 22"/>
<g transform="translate(24,250)"><rect width="250" height="118" rx="18" fill="#171B1F"/><text x="20" y="44" class="tl">✨ 22:00</text><text x="20" y="80" class="tw">Torre piscando</text><text x="20" y="106" class="ts">Metrô 1 + 9 → Trocadéro</text></g>
'''
def pin(p,emoji,title,sub,dx,dy,color="#171B1F",big=False):
    r=40 if big else 32
    return f'''<circle cx="{p[0]:.0f}" cy="{p[1]:.0f}" r="{r}" fill="#fff" stroke="{color}" stroke-width="6"/><text x="{p[0]:.0f}" y="{p[1]+13:.0f}" text-anchor="middle" font-size="{34 if big else 28}">{emoji}</text>
<g transform="translate({p[0]+dx:.0f},{p[1]+dy:.0f})"><text class="pt">{title}</text><text y="34" class="ps">{sub}</text></g>'''
svg+=pin(casa,"🏠","Casa","saída 18:00",-220,0,"#A6293F",True)
svg+=pin(jus,"Ⓜ️","Jussieu","5 min a pé",-60,78)
svg+=pin(cha,"Ⓜ️","Châtelet","desce do metrô",-120,78)
svg+=pin(ver,"👕","Rue de la Verrerie","18:15–19:15 · casacos",-60,92,"#A6293F",True)
svg+=pin(forum,"🛍️","B · Forum des Halles","Zara · fecha 20:30",-150,-90)
svg+=pin(louvre,"🖼️","A · Louvre","última entrada 20:00",-120,88,"#A6293F",True)
svg+=pin(monge,"Ⓜ️","Place Monge","volta: metrô 7",-250,10)
svg+='<text x="380" y="488" class="lab" fill="#A6293F">A · 20 min a pé (Rue de Rivoli)</text><text x="560" y="420" class="lab" fill="#171B1F">B · 5 min</text>'
svg+='<g transform="translate(24,1060)"><line x1="0" y1="16" x2="56" y2="16" class="walk"/><text x="70" y="26" class="lg">a pé</text><line x1="170" y1="16" x2="226" y2="16" stroke="#F3A4BA" stroke-width="14" stroke-linecap="round"/><text x="240" y="26" class="lg">metrô 7</text><text x="0" y="78" class="lg2">Mapa esquemático · distâncias aproximadas</text></g>'
svg+='</svg>'
steps=[("18:00","Sair de casa","A pé até Jussieu → Metrô 7 → Châtelet (3 paradas)",False),
("18:15","Garimpo de casaco","Kilo Shop + Free'P'Star · Rue de la Verrerie",False),
("19:15","DECIDIR","Achou casaco → <b>A · Louvre</b> (a pé, 20 min)<br>Não achou → <b>B · Forum des Halles</b> (5 min)",True),
("19:35","Louvre","Ala Denon: Mona Lisa · Vitória de Samotrácia",False),
("22:00","Torre piscando","Trocadéro (opcional se estiverem cansados)",False)]
tl="".join(f'<div class="st{" hot" if h else ""}"><div class="tm">{t}</div><div><div class="sh">{a}</div><div class="sd">{b}</div></div></div>' for t,a,b,h in steps)
html=f'''<!DOCTYPE html><html><head><meta charset="utf-8"><link href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,700&family=Work+Sans:wght@500;600;700&family=IBM+Plex+Mono:wght@600&display=swap" rel="stylesheet"><style>
*{{box-sizing:border-box;margin:0}}body{{width:1080px;background:#F4F1E8;font-family:'Work Sans','Noto Color Emoji',sans-serif;color:#171B1F}}
.hd{{padding:56px 56px 28px;background:#A6293F;color:#fff}}.k{{font:600 26px 'IBM Plex Mono',monospace;letter-spacing:.12em;opacity:.85}}h1{{font:700 72px/1.02 Fraunces,serif;margin-top:10px}}
svg text{{font-family:'Work Sans','Noto Color Emoji',sans-serif}}.pt{{font-size:30px;font-weight:700;fill:#171B1F;paint-order:stroke;stroke:#F4F1E8;stroke-width:8px}}.ps{{font-size:24px;font-weight:500;fill:#3A424B;paint-order:stroke;stroke:#F4F1E8;stroke-width:8px}}
.riv{{font:italic 600 30px Fraunces,serif;fill:#4A86AE}}.isl{{font-size:19px;font-weight:600;fill:#7A8590}}.pill{{font-size:24px;font-weight:700;fill:#171B1F}}
.walk{{stroke:#171B1F;stroke-width:6;stroke-dasharray:4 14;stroke-linecap:round;fill:none}}.walkA{{stroke:#A6293F;stroke-width:9;stroke-dasharray:4 16;stroke-linecap:round;fill:none}}.walkB{{stroke:#171B1F;stroke-width:6;stroke-dasharray:4 14;stroke-linecap:round;fill:none}}
.lab{{font-size:25px;font-weight:700;paint-order:stroke;stroke:#F4F1E8;stroke-width:8px}}.tl{{font:600 34px 'IBM Plex Mono',monospace;fill:#F7D96B}}.tw{{font-size:28px;font-weight:700;fill:#fff}}.ts{{font-size:20px;fill:#C9CED3}}
.lg{{font-size:24px;font-weight:600;fill:#3A424B}}.lg2{{font-size:20px;fill:#8D96A0}}
.tlw{{padding:34px 56px 56px;background:#FAFAF7}}.st{{display:grid;grid-template-columns:150px 1fr;gap:20px;padding:20px 0;border-bottom:2px solid #E6E7E0}}.st:last-child{{border:0}}
.tm{{font:600 34px 'IBM Plex Mono',monospace}}.sh{{font:700 36px Fraunces,serif}}.sd{{font-size:27px;line-height:1.4;color:#3A424B;margin-top:4px}}
.hot{{background:#FBEAEE;border:3px solid #A6293F;border-radius:20px;padding:22px 20px;margin:10px -20px}}.hot .tm,.hot .sh{{color:#A6293F}}
</style></head><body><div class="hd"><div class="k">🇫🇷 HOJE À NOITE · SEXTA 04/12</div><h1>Casaco, Louvre e a Torre</h1></div>{svg}<div class="tlw">{tl}</div></body></html>'''
open('mapa.html','w').write(html)

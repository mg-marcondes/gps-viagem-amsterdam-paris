LINES={"7":("#F3A4BA","#171B1F"),"1":("#FFCD00","#171B1F"),"9":("#B6BD00","#171B1F"),"6":("#6ECA97","#171B1F")}
def badge(n,size=64):
    bg,fg=LINES[n]; return f'<span class="bd" style="width:{size}px;height:{size}px;background:{bg};color:{fg};font-size:{int(size*.56)}px">{n}</span>'
def metro(n,embarca,direcao,stations,dica="",parada=None):
    bg,_=LINES[n]
    rows=""
    for i,(st,kind) in enumerate(stations):
        cls={"in":"sin","mid":"smid","out":"sout","skip":"sskip"}[kind]
        tag={"in":'<em class="tin">ENTRE AQUI</em>',"out":f'<em class="tout">DESÇA AQUI · {parada or len([s for s in stations if s[1] in ("mid","out")])}ª parada</em>',"mid":"","skip":""}[kind]
        rows+=f'<div class="srow {cls}"><span class="sdot" style="border-color:{bg}"></span><span class="sname">{st}</span>{tag}</div>'
    return f'''<div class="metro"><div class="mtop">{badge(n)}<div><div class="mlab">METRÔ LINHA {n}</div><div class="memb">Entre na estação <b>{embarca}</b></div></div></div>
<div class="dir">Na plataforma, procure a placa:<div class="dirsign" style="border-color:{bg}">{badge(n,44)}<span>Direction <b>{direcao}</b></span></div></div>
<div class="strip" style="--c:{bg}">{rows}</div>{f'<div class="mdica">{dica}</div>' if dica else ''}</div>'''
def walk(txt,mins): return f'<div class="walk"><span class="wi">🚶</span><div>{txt}<div class="wm">{mins}</div></div></div>'
def step(n,hora,titulo,body,hot=False):
    return f'<section class="step{" hot" if hot else ""}"><div class="sh"><span class="num">{n}</span><div><div class="hora">{hora}</div><h2>{titulo}</h2></div></div>{body}</section>'
S=[]
S.append(step(1,"18:00","Saia de casa e ande até o metrô Jussieu",walk("Do apartamento até a estação <b>Jussieu</b>. Procure a placa <b>METRO</b> ou um <b>M</b> na rua e desça a escada.","~5 minutos a pé")+'<div class="tip">🎫 Na catraca: <b>cada um encosta o próprio cartão Navigo</b>. Guarde o cartão até sair do metrô.</div>'))
S.append(step(2,"18:05","Pegue o metrô 7 até Châtelet",metro("7","Jussieu","La Courneuve – 8 Mai 1945",[("Jussieu","in"),("Sully – Morland","mid"),("Pont Marie","mid"),("Châtelet","out")],"Contando: 1 Sully-Morland, 2 Pont Marie, <b>3 Châtelet → desce</b>.")))
S.append(step(3,"18:15","Ande até a rua das lojas de roupa",walk("Saia da estação para a rua. No Google Maps, busque <b>“Kilo Shop Rue de la Verrerie”</b>. A <b>Free'P'Star</b> fica na mesma rua.","~8 minutos a pé")+'<div class="tip">👕 Procurem <b>casaco comprido de lã</b> (na etiqueta: <i>laine</i>) e <b>cachecol</b>. As lojas fecham por volta de 19:30.</div>'))
S.append(step(4,"19:15","Hora de decidir!",'<div class="choice"><div class="opt a"><div class="ot">A · Acharam casaco</div><div class="ob">Vão para o <b>Louvre</b>, passo 5 ⬇</div></div><div class="opt b"><div class="ot">B · Não acharam</div><div class="ob">Andem 5 min até o <b>Forum des Halles</b> (Zara, fecha 20:30). Para voltar para casa: <b>Metrô 7</b> em Châtelet, direction <b>Villejuif / Mairie d\'Ivry</b>, <b>3ª parada: Jussieu</b>.</div></div></div>',True))
S.append(step(5,"19:15","Ande até o Louvre",walk("Vá até a <b>Rue de Rivoli</b> (a rua grande e reta) e siga por ela. O Louvre é o <b>palácio gigante do lado esquerdo</b>. A entrada é a <b>pirâmide de vidro</b>, no pátio do meio.","~20 minutos a pé")+'<div class="tip">⏰ <b>Última entrada: 20:00.</b> Sem reserva, perguntem na fila: <i>“Sans réservation, c\'est possible ?”</i> (sãn rezervasión, sé possíbl?)</div><div class="tip">🖼️ Lá dentro, sigam as placas da <b>Joconde (Mona Lisa)</b>, na ala <b>Denon</b>. O museu fecha às 21:00.</div>'))
S.append(step(6,"21:15","Metrô 1 até Franklin D. Roosevelt",metro("1","Palais Royal – Musée du Louvre","La Défense",[("Palais Royal – Musée du Louvre","in"),("Tuileries","mid"),("Concorde","mid"),("Champs-Élysées – Clemenceau","mid"),("Franklin D. Roosevelt","out")],"A estação fica <b>do lado do Louvre</b>. Depois de descer, <b>não saia na rua</b>: siga as placas com o <b>9</b> verde-oliva.")))
S.append(step(7,"21:35","Troque para o metrô 9 até Trocadéro",metro("9","Franklin D. Roosevelt","Pont de Sèvres",[("Franklin D. Roosevelt","in"),("Alma – Marceau","mid"),("Iéna","mid"),("Trocadéro","out")],"Saia seguindo a placa <b>Tour Eiffel</b>. Vá até a <b>praça grande</b>: a Torre aparece na sua frente.")))
S.append(step(8,"22:00","✨ A Torre pisca!",'<div class="tip big">Nos <b>5 primeiros minutos</b> de cada hora cheia (22:00, 23:00), a Torre fica cheia de luzinhas piscando. Fiquem prontos com o celular filmando às 21:59!</div>',True))
S.append(step(9,"22:15","Voltar para casa (2 metrôs)",metro("6","Trocadéro","Nation",[("Trocadéro","in"),("Passy · Bir-Hakeim · Montparnasse · … (14 estações)","skip"),("Place d'Italie","out")],"É uma viagem longa: <b>15 paradas</b> (~25 min). Desçam em <b>Place d'Italie</b> e sigam as placas com o <b>7</b> rosa.",15)+metro("7","Place d'Italie","La Courneuve – 8 Mai 1945",[("Place d'Italie","in"),("Les Gobelins","mid"),("Censier – Daubenton","mid"),("Place Monge","out")],"Saindo de Place Monge, são <b>~5 min a pé</b> até em casa.")+'<div class="tip">🚕 Cansados ou tarde demais? Um Uber do Trocadéro até em casa leva uns 20 min.</div>'))
html=f'''<!DOCTYPE html><html><head><meta charset="utf-8"><link href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,700&family=Work+Sans:wght@500;600;700;800&family=IBM+Plex+Mono:wght@600&display=swap" rel="stylesheet"><style>
*{{box-sizing:border-box;margin:0}}body{{width:1080px;background:#F4F1E8;font-family:'Work Sans','Noto Color Emoji',sans-serif;color:#171B1F}}
.hd{{padding:56px 56px 36px;background:#A6293F;color:#fff}}.k{{font:600 26px 'IBM Plex Mono',monospace;letter-spacing:.12em;opacity:.85}}h1{{font:700 70px/1.04 Fraunces,serif;margin-top:10px}}
.leg{{display:flex;gap:18px;margin-top:22px;flex-wrap:wrap;font-size:24px;font-weight:600}}.leg span{{display:flex;align-items:center;gap:8px}}
.bd{{display:inline-flex;align-items:center;justify-content:center;border-radius:50%;font-weight:800;flex:none}}
.wrap{{padding:28px 40px 50px}}.step{{background:#fff;border:3px solid #E6E7E0;border-radius:28px;padding:30px;margin-bottom:26px}}.hot{{border-color:#A6293F;background:#FFF7F8}}
.sh{{display:flex;gap:20px;align-items:center;margin-bottom:18px}}.num{{width:70px;height:70px;border-radius:50%;background:#171B1F;color:#fff;display:flex;align-items:center;justify-content:center;font:800 36px 'Work Sans';flex:none}}
.hot .num{{background:#A6293F}}.hora{{font:600 26px 'IBM Plex Mono',monospace;color:#A6293F}}h2{{font:700 40px/1.1 Fraunces,serif}}
.walk{{display:flex;gap:18px;font-size:29px;line-height:1.4;background:#F4F1E8;border-radius:18px;padding:20px}}.wi{{font-size:44px}}.wm{{margin-top:6px;font-weight:700;color:#A6293F}}
.tip{{margin-top:14px;font-size:27px;line-height:1.42;background:#FFF4DC;border:2px solid #EFC36C;border-radius:16px;padding:16px 20px;color:#4A3500}}.tip.big{{font-size:31px}}
.metro{{border:3px solid #E6E7E0;border-radius:22px;padding:22px;margin-top:6px}}.metro+.metro{{margin-top:18px}}.mtop{{display:flex;gap:18px;align-items:center}}
.mlab{{font:600 22px 'IBM Plex Mono',monospace;letter-spacing:.08em;color:#5B6470}}.memb{{font-size:29px}}
.dir{{margin-top:18px;font-size:26px;color:#3A424B}}.dirsign{{margin-top:10px;display:flex;gap:14px;align-items:center;background:#1E2B4A;color:#fff;border-radius:12px;padding:14px 18px;font-size:30px;border-left:14px solid}}
.strip{{position:relative;margin:22px 0 4px 14px}}.strip::before{{content:'';position:absolute;left:17px;top:22px;bottom:22px;width:12px;background:var(--c);border-radius:6px}}
.srow{{position:relative;display:flex;align-items:center;gap:20px;padding:9px 0;font-size:29px}}.sdot{{width:46px;height:46px;border-radius:50%;background:#fff;border:8px solid;position:relative;z-index:1;flex:none}}
.sin .sname,.sout .sname{{font-weight:800}}.sout .sdot{{background:#A6293F;border-color:#A6293F!important;width:52px;height:52px;margin-left:-3px}}.sskip .sname{{color:#8D96A0;font-style:italic}}.sskip .sdot{{width:30px;height:30px;margin-left:8px;border-width:6px}}
.tin,.tout{{font:700 19px 'IBM Plex Mono',monospace;letter-spacing:.06em;padding:6px 10px;border-radius:8px;font-style:normal}}.tin{{background:#171B1F;color:#fff}}.tout{{background:#A6293F;color:#fff}}
.mdica{{margin-top:14px;font-size:26px;line-height:1.4;color:#3A424B}}
.choice{{display:grid;gap:14px}}.opt{{border-radius:18px;padding:18px 22px;font-size:27px;line-height:1.4}}.opt.a{{background:#E7F6ED;border:3px solid #A9DDBC}}.opt.b{{background:#F4F1E8;border:3px solid #E6E7E0}}.ot{{font:700 32px Fraunces,serif;margin-bottom:6px}}
</style></head><body><div class="hd"><div class="k">🇫🇷 HOJE · SEXTA 04/12 · PASSO A PASSO</div><h1>Do apartamento ao Louvre e à Torre</h1>
<div class="leg"><span>{badge("7",40)} rosa</span><span>{badge("1",40)} amarela</span><span>{badge("9",40)} verde-oliva</span><span>{badge("6",40)} verde</span></div></div>
<div class="wrap">{"".join(S)}</div></body></html>'''
open('hoje.html','w').write(html)

import json, html
DAYS = [
 ("sexta","SEXTA · 04 DEZ","Garimpo de roupa, Louvre e a Torre piscando","Hoje",[
  ("AGORA","🚇","Ir para Châtelet","A pé até <b>Jussieu</b> (5 min) → <b>Metrô 7</b> sentido La Courneuve → <b>Châtelet</b> (3 paradas)",False),
  ("18:00","👕","Garimpo na Rue de la Verrerie","~8 min a pé de Châtelet. <b>Free'P'Star</b> (vintage barato) e <b>Kilo Shop</b> (paga por quilo). Lojas fecham ~19:30–20:00",False),
  ("19:15","🛍️","Plano B: lojas de rede","<b>Westfield Forum des Halles</b>, do lado de Châtelet: Zara, H&M, Uniqlo, Bershka, Nike",False),
  ("19:30","🖼️","Louvre grátis (1ª sexta)","~15 min a pé pela Rue de Rivoli. Sem reserva: fila da pirâmide, <i>“Sans réservation, c'est possible ?”</i> <b>Última entrada 20:00</b>",False),
  ("21:00","📸","Pirâmide iluminada","Reflexo na água, bem mais vazio. Do lado: <b>colunas listradas do Palais Royal</b>",True),
  ("21:15","🚇","Rumo ao Trocadéro","<b>Metrô 1</b> → Franklin D. Roosevelt → <b>Metrô 9</b> → <b>Trocadéro</b> (~25 min)",False),
  ("22:00","✨","Torre Eiffel piscando","Pisca nos 5 primeiros minutos de cada hora. Foto de frente no Trocadéro",True),
  ("VOLTA","🏠","Para casa","<b>Metrô 6</b> sentido Nation → Place d'Italie → <b>Metrô 7</b> sentido La Courneuve → <b>Place Monge</b>",False),
 ],"Se o Louvre não deixar entrar: Galerie Vivienne (5 min a pé) e depois a Torre às 22:00."),
 ("sabado","SÁBADO · 05 DEZ","Île de la Cité, Orsay e barco no Sena","Sábado",[
  ("09:30","⛪","Notre-Dame","A pé de casa (~10 min). Entrada grátis; reservar horário no site evita a fila",False),
  ("10:30","🌈","Sainte-Chapelle","Vitrais do chão ao teto. Paga, reserve horário. Fica ao lado",False),
  ("11:30","📸","Fotos na Cité","<b>Shakespeare and Company</b> (fachada verde) · <b>Place Dauphine</b> · <b>Pont Neuf</b>",True),
  ("12:30","🥐","Almoço","Quartier Latin ou Saint-Germain",False),
  ("14:00","🕰️","Musée d'Orsay","Grátis no fim de semana dos 40 anos, <b>com reserva</b> (confirmar). Foto no <b>relógio gigante</b>. ~15 min a pé pela beira do Sena",True),
  ("16:50","🌅","Pôr do sol na Pont Alexandre III","A ponte mais bonita de Paris, com a Torre ao fundo. ~15 min a pé do Orsay",True),
  ("19:00","🗼","Champ de Mars à noite","Jantar por perto e foto de baixo para cima. Torre pisca às 19:00 e 20:00",True),
  ("21:30","🚢","Barco no Sena (já reservado)","Chegar 15–20 min antes. Ponto de embarque está no bilhete",False),
 ],"Lembrete: o barco é às 21:30. Eu aviso às 20:43."),
 ("domingo","DOMINGO · 06 DEZ","Fotos da Torre, Panthéon e compras","Domingo",[
  ("07:40","🚇","Sair de casa","<b>Metrô 10</b> (Cardinal Lemoine) → La Motte-Picquet–Grenelle → <b>Metrô 6</b> → <b>Bir-Hakeim</b>",False),
  ("08:00–11:00","📸","Os 10 pontos do vídeo","1 Pont de Bir-Hakeim · 2 Av. de Camoëns · 3 Trocadéro · 4 Av. de New York · 5 Port Debilly · 6 Passerelle Debilly · 7 Rue de l'Université · 8 Rue de Monttessuy · 9 Pont d'Iéna · 10 Rue de Buenos Aires",True),
  ("11:15","☕","Café / brunch","Recarregar a bateria (e o celular)",False),
  ("12:30","🛍️","Galeries Lafayette + Printemps","<b>Metrô 9</b> (Trocadéro) → Chaussée d'Antin. <b>Terraço grátis</b> com vista da Torre e patinação de Natal",True),
  ("15:00","🏛️","Panthéon grátis (1º domingo)","<b>Metrô 7</b> direto → <b>Place Monge</b>. Última entrada 17:15. Foto na <b>Rue Soufflot</b>",True),
  ("17:00","👕","Le Marais","Melhor bairro para roupa; muitas lojas abrem no domingo. ~25 min a pé pela Île Saint-Louis",False),
  ("19:00","🎄","Luzes de Natal","<b>Metrô 1</b> (Saint-Paul) → Franklin D. Roosevelt. Champs-Élysées até o Arco do Triunfo",True),
  ("22:00","😴","Dormir cedo","Segunda: acordar 06:30, sair 07:30. Eurostar às 09:24",False),
 ],"Amanhecer ~08:35: as fotos saem vazias como no vídeo. Leve um tripé pequeno ou use o timer."),
]
CSS = open('/tmp/claude-1000/s/216528760910/scratchpad/roteiro/style.css').read()
for slug,kicker,title,tag,items,foot in DAYS:
    rows=""
    for t,ic,h,d,photo in items:
        rows+=f'''<div class="row{' photo' if photo else ''}"><div class="time">{t}</div><div class="dot"><span>{ic}</span></div><div class="body"><div class="h">{h}{'<em>FOTO</em>' if photo else ''}</div><div class="d">{d}</div></div></div>'''
    doc=f'''<!DOCTYPE html><html><head><meta charset="utf-8"><link href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,600;9..144,700&family=Work+Sans:wght@400;500;600&family=IBM+Plex+Mono:wght@500;600&display=swap" rel="stylesheet"><style>{CSS}</style></head><body><div class="card">
<div class="top"><div class="flag">🇫🇷 PARIS</div><div class="kicker">{kicker}</div><h1>{title}</h1><div class="base">🏠 5 Cité du Cardinal Lemoine · 5ᵉ</div></div>
<div class="list">{rows}</div>
<div class="foot">💡 {foot}</div>
<div class="sig">GPS de Viagem · horários de Paris</div></div></body></html>'''
    open(f'/tmp/claude-1000/s/216528760910/scratchpad/roteiro/{slug}.html','w').write(doc)
print("ok")

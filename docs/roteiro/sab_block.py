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
b+=pin(sh,"📚","Shakespeare & Co","livraria · FOTO",-100,82)
b+=pin(nd,"⛪","Notre-Dame + Ste-Chapelle","09:45",-90,-66,"#A6293F",True)
b+=pin(dau,"📸","Pont Neuf + Pl. Dauphine","FOTO",-40,82)
b+=pin(orsay,"🕰️","Orsay","14:00 · relógio · FOTO",50,10,"#A6293F",True)
b+=pin(alex,"🌅","Pont Alexandre III","16:50 · pôr do sol",50,-64,"#A6293F",True)
b+=box(24,310,340,"🗼 19:00","Champ de Mars","Metrô 8 Invalides → École Militaire")
b+=box(600,310,450,"🚢 21:30","Barco no Sena (reservado)","Embarque: ver bilhete · chegar 21:10")
b+='<text x="116" y="478" class="lab" fill="#9C6FB0">metrô 8</text><text x="120" y="720" class="lab" fill="#A6293F">a pé ~15 min</text>'
b+='<text x="40" y="960" class="lab">⬇ Margem esquerda = lado de casa</text>'

/* =========================================================
   DADOS AUDITADOS — NÃO EDITAR À MÃO.
   Extraído automaticamente do index.html original.
   Qualquer alteração aqui é detectada por scripts/verify-data.mjs,
   que compara este arquivo com a versão do git campo a campo.
   ========================================================= */

const NC = "NÃO CONFIRMADO";

const HOST_NOTE = "<b>Instruções do anfitrião (reserva Airbnb):</b> Check-in autônomo — <b>caixa de chave na porta de entrada</b> · Metrô linha 10, estação Cardinal Lemoine (bem perto) · Metrô linha 7, estação Jussieu (poucos minutos a pé) · RER B, estação Saint-Michel – Notre-Dame (~10 min a pé) · Ônibus 47, 63, 67, 72, 87 e 89. A rota principal deste guia é a do RER B.";

function mapsLink(query){
  return "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(query);
}

const ROUTES = [
  {
    id:1, code:"ROTA 01", title:"Schiphol → Wibautstraat 150",
    dateLabel:"02 DEZ", orderISO:"2026-12-02T14:55:00", keyTime:"14:55 (chegada do voo)",
    country:"nl", modeIcon:"✈️", durationLabel:"~25–30 min (2 trechos)",
    mapsQuery:"Volkshotel, Wibautstraat 150, Amsterdam",
    stayNotes:["🏨 <b>Volkshotel: check-in a partir das 16:00</b> (reserva). O voo pousa às 14:55."],
    chain:[
      {place:"Schiphol Airport"}, {mode:"🚆 NS"},
      {place:"Amsterdam Centraal"}, {mode:"🚇 Metro 53/54"},
      {place:"Wibautstraat"}
    ],
    legs:[
      { label:"Trecho 1 — Trem", accent:"nl",
        ondeEstou:"Schiphol Airport (estação de trem, dentro do aeroporto)",
        oQuePegar:"Trem NS (Sprinter)",
        direcao:"Trem que para em <b>Amsterdam Centraal</b> (direto)",
        paradas:["Amsterdam Lelylaan","Amsterdam Sloterdijk"],
        ondeDescer:"Amsterdam Centraal",
        saida:NC,
        caminhada:"Não se aplica (troca direto para o metrô, mesma estação)",
        destino:"Amsterdam Centraal",
        duracao:"16–17 min",
        ticket:"App NS, máquina, ou OVpay — tarifa " + NC,
        mala:"Compatível. Elevador na plataforma: " + NC
      },
      { label:"Trecho 2 — Metrô", accent:"nl",
        ondeEstou:"Amsterdam Centraal, nível do metrô",
        oQuePegar:"Metrô GVB — linha 53 ou 54",
        direcao:"<b>Gaasperplas</b> (linha 53) ou <b>Gein</b> (linha 54)",
        paradas:["Nieuwmarkt","Waterlooplein","Weesperplein"],
        ondeDescer:"Wibautstraat",
        saida:NC,
        caminhada:NC,
        destino:"Volkshotel Amsterdam — Wibautstraat 150",
        duracao:"7–8 min",
        ticket:"GVB 1h = €3,40/pessoa, ou OVpay",
        mala:"Compatível. Elevador na estação: " + NC
      }
    ],
    naoConfunda:[
      "No trem, confirme que o destino no painel é <b>Amsterdam Centraal</b>.",
      "No metrô, a direção certa é <b>Gaasperplas ou Gein</b> — nunca \"Isolatorweg\" (é outra linha)."
    ]
  },
  {
    id:2, code:"ROTA 02", title:"Wibautstraat 150 → Amsterdam Centraal",
    dateLabel:"", orderISO:"2026-12-04T08:00:00",
    country:"nl", modeIcon:"🚇", durationLabel:"7–8 min",
    mapsQuery:"Amsterdam Centraal",
    stayNotes:["🏨 <b>Volkshotel: checkout até 12:00</b> (reserva). O Eurostar sai às 11:10 — faça o checkout antes de sair para a estação."],
    chain:[{place:"Volkshotel (Wibautstraat 150)"},{mode:"🚇 Metro 53/54"},{place:"Amsterdam Centraal"}],
    legs:[
      { label:null, accent:"nl",
        ondeEstou:"Volkshotel Amsterdam — Wibautstraat 150",
        oQuePegar:"Metrô GVB — linha 53 ou 54",
        direcao:"<b>Centraal Station</b>",
        paradas:["Weesperplein","Waterlooplein","Nieuwmarkt"],
        ondeDescer:"Amsterdam Centraal (estação terminal)",
        saida:NC,
        caminhada:NC + " (distância até a estação Wibautstraat)",
        destino:"Amsterdam Centraal",
        duracao:"7–8 min",
        ticket:"GVB 1h = €3,40/pessoa, ou OVpay",
        mala:"Compatível"
      }
    ],
    naoConfunda:["Confirme na plataforma que a direção é <b>Centraal Station</b>. Se aparecer Gaasperplas ou Gein, é o sentido contrário."]
  },
  {
    id:3, code:"ROTA 03", title:"Amsterdam Centraal → Paris Gare du Nord",
    dateLabel:"04 DEZ", orderISO:"2026-12-04T11:10:00",
    country:"intl", modeIcon:"🚄", durationLabel:"~3h25 (11:10 → 14:35)",
    mapsQuery:"Gare du Nord, Paris",
    chain:[{place:"Amsterdam Centraal"},{mode:"🚄 Eurostar"},{place:"Paris Gare du Nord"}],
    legs:[
      { label:null, accent:"eurostar",
        ondeEstou:"Amsterdam Centraal, área Eurostar",
        oQuePegar:"Eurostar — trem que para em Paris Gare du Nord",
        direcao:"Direto, sem baldeação",
        paradas:"Não se aplica (trem internacional direto)",
        ondeDescer:"Paris Gare du Nord",
        saida:NC + " (plataforma de embarque)",
        caminhada:"Não se aplica",
        destino:"Paris Gare du Nord",
        duracao:"~3h25",
        ticket:"Já reservado — leve o bilhete/QR code e o passaporte",
        mala:"Standard/Plus: 2 peças de bagagem + 1 item de mão, sem limite de peso (desde que transportável)"
      }
    ],
    confirmedTime:{ tag:"Reserva confirmada", dep:"11:10", arr:"14:35", sub:"~3h25 de viagem" },
    checkinNote:"<b>Chegada recomendada: 09:40–09:55</b> (~75–90 min antes). Há controle de passaporte antes do embarque — confirme no e-mail/app da sua reserva se o tempo mínimo é este.",
    naoConfunda:["O horário certo é <b>11:10</b>, não meio-dia — foi o erro mais grave do manual antigo. Chegue com folga por causa do controle de passaporte."]
  },
  {
    id:4, code:"ROTA 04", title:"Gare du Nord → 5 Cité du Cardinal Lemoine",
    dateLabel:"04 DEZ", orderISO:"2026-12-04T14:35:00",
    country:"fr", modeIcon:"🚈", durationLabel:"~25–30 min (trem + caminhada)",
    mapsQuery:"5 Cité du Cardinal Lemoine, 75005 Paris",
    stayNotes:["🏨 <b>Check-in autônomo:</b> caixa de chave na porta de entrada (instrução do anfitrião). Apartamento no <b>RDC = térreo</b>. Horário de check-in: " + NC + " — confira na reserva nova. O Eurostar chega às 14:35."],
    hostNote:HOST_NOTE,
    chain:[{place:"Paris Gare du Nord"},{mode:"🚈 RER B"},{place:"Saint-Michel – Notre-Dame"},{mode:"🚶 ~13 min"},{place:"5 Cité du Cardinal Lemoine"}],
    legs:[
      { label:"Trecho 1 — RER B", accent:"fr",
        ondeEstou:"Paris Gare du Nord — siga as placas <b>RER B</b> (plataformas no subsolo)",
        oQuePegar:"RER B",
        direcao:"Sentido sul — <b>Robinson / Saint-Rémy-lès-Chevreuse / Massy-Palaiseau</b>",
        paradas:["Châtelet – Les Halles"],
        ondeDescer:"<b>Saint-Michel – Notre-Dame</b> (2ª parada — não siga até Luxembourg / Port-Royal)",
        saida:NC,
        caminhada:"Ver Trecho 2",
        destino:"Saint-Michel – Notre-Dame (estação do RER)",
        duracao:"~7–10 min de trem (estimativa própria)",
        ticket:"€2,55/pessoa (bilhete Métro-Train-RER, tarifa 2026) — máquina ou app IDFM, validar na catraca e guardar até sair",
        mala:"Compatível. Elevador nas estações: " + NC
      },
      { label:"Trecho 2 — A pé", accent:"fr",
        ondeEstou:"Saint-Michel – Notre-Dame, na rua (lado da Place Saint-Michel)",
        oQuePegar:"Caminhada",
        direcao:"Para o leste, rumo ao Boulevard Saint-Germain / Rue du Cardinal Lemoine — siga o \"Como chegar\" do mapa",
        paradas:"Não se aplica",
        ondeDescer:"Não se aplica",
        saida:NC,
        caminhada:"<b>~985 m / ~13 min</b> (calculado no OpenStreetMap). Com mala, conte 15–18 min.",
        destino:"5 Cité du Cardinal Lemoine, 75005 — térreo (RDC)",
        duracao:"~13–18 min",
        ticket:"Não se aplica",
        mala:"Calçada comum de Paris, trechos de pedra"
      }
    ],
    naoConfunda:[
      "❌ <b>Não desça em Châtelet – Les Halles</b> (1ª parada). A sua é a <b>2ª: Saint-Michel – Notre-Dame</b>.",
      "Confirme sentido <b>sul</b> antes de embarcar — o mesmo das placas Robinson / Saint-Rémy / Massy.",
      "A estação de <b>metrô</b> Saint-Michel (linha 4) está fechada até 19/12. Isso não afeta você: a estação do <b>RER B</b> funciona normal.",
      "Plano B, menos caminhada e mais escada: <b>Metrô 4</b> sentido Bagneux–Lucie Aubrac até <b>Odéon</b> → <b>Metrô 10</b> sentido Gare d'Austerlitz até <b>Cardinal Lemoine</b> (3ª parada depois de Odéon — passa por Cluny–La Sorbonne e Maubert–Mutualité). De lá, ~305 m / ~4 min a pé.",
      "Obras no RER B (01–11/12, exceto 05 e 06) são <b>só à noite, a partir das 22:45</b>, entre Châtelet e o aeroporto CDG — não afetam este trajeto à tarde."
    ]
  },
  {
    id:5, code:"ROTA 05", title:"5 Cité du Cardinal Lemoine → Gare du Nord",
    dateLabel:"07 DEZ", orderISO:"2026-12-07T07:30:00",
    country:"fr", modeIcon:"🚈", durationLabel:"~25–30 min (caminhada + trem)",
    mapsQuery:"Gare du Nord, Paris",
    stayNotes:["🏨 <b>Checkout:</b> horário " + NC + " — confira na reserva nova e deixe a chave como o anfitrião pedir. O Eurostar sai às 09:24."],
    hostNote:HOST_NOTE,
    chain:[{place:"5 Cité du Cardinal Lemoine"},{mode:"🚶 ~13 min"},{place:"Saint-Michel – Notre-Dame"},{mode:"🚈 RER B"},{place:"Paris Gare du Nord"}],
    legs:[
      { label:"Trecho 1 — A pé", accent:"fr",
        ondeEstou:"5 Cité du Cardinal Lemoine, 75005",
        oQuePegar:"Caminhada",
        direcao:"Para o oeste, até a Place Saint-Michel — siga o \"Como chegar\" do mapa",
        paradas:"Não se aplica",
        ondeDescer:"Não se aplica",
        saida:"Não se aplica",
        caminhada:"<b>~985 m / ~13 min</b> (calculado no OpenStreetMap). Com mala, conte 15–18 min.",
        destino:"Estação RER Saint-Michel – Notre-Dame",
        duracao:"~13–18 min",
        ticket:"Não se aplica",
        mala:"Calçada comum de Paris, trechos de pedra"
      },
      { label:"Trecho 2 — RER B", accent:"fr",
        ondeEstou:"Saint-Michel – Notre-Dame, plataforma do RER B",
        oQuePegar:"RER B",
        direcao:"Sentido norte — <b>Mitry-Claye / Aéroport Charles de Gaulle</b>",
        paradas:["Châtelet – Les Halles"],
        ondeDescer:"<b>Paris Gare du Nord</b> (2ª parada)",
        saida:"Siga sinalização \"Eurostar\" dentro da estação",
        caminhada:"Não se aplica",
        destino:"Paris Gare du Nord",
        duracao:"~7–10 min de trem (estimativa própria)",
        ticket:"€2,55/pessoa (bilhete Métro-Train-RER, tarifa 2026) — máquina ou app IDFM, validar na catraca",
        mala:"Compatível. Elevador nas estações: " + NC
      }
    ],
    recNote:"🕗 <b>Saída recomendada do alojamento (estimativa própria, não oficial):</b> ~07:30–07:40, para chegar em Gare du Nord dentro da janela 07:54–08:09 do Eurostar das 09:24.",
    naoConfunda:[
      "Na Saint-Michel, embarque sentido <b>norte</b> (Mitry-Claye / CDG) — o oposto da Rota 04.",
      "Plano B: <b>Metrô 10</b> em Cardinal Lemoine sentido Boulogne até <b>Odéon</b> → <b>Metrô 4</b> sentido Porte de Clignancourt até <b>Gare du Nord</b>.",
      "Obras noturnas do RER B (a partir das 22:45) não afetam a manhã de segunda."
    ]
  },
  {
    id:6, code:"ROTA 06", title:"Paris Gare du Nord → Amsterdam Centraal",
    dateLabel:"07 DEZ", orderISO:"2026-12-07T09:24:00",
    country:"intl", modeIcon:"🚄", durationLabel:"~4h26 (09:24 → 13:50)",
    mapsQuery:"Amsterdam Centraal",
    chain:[{place:"Paris Gare du Nord"},{mode:"🚄 Eurostar"},{place:"Amsterdam Centraal"}],
    legs:[
      { label:null, accent:"eurostar",
        ondeEstou:"Paris Gare du Nord, área Eurostar",
        oQuePegar:"Eurostar — trem que para em Amsterdam Centraal",
        direcao:"Direto, sem baldeação",
        paradas:"Não se aplica (trem internacional direto)",
        ondeDescer:"Amsterdam Centraal",
        saida:NC + " (plataforma de embarque)",
        caminhada:"Não se aplica",
        destino:"Amsterdam Centraal",
        duracao:"~4h26",
        ticket:"Já reservado — leve o bilhete/QR code e o passaporte",
        mala:"Standard/Plus: 2 peças de bagagem + 1 item de mão, sem limite de peso (desde que transportável)"
      }
    ],
    confirmedTime:{ tag:"Reserva confirmada", dep:"09:24", arr:"13:50", sub:"~4h26 de viagem" },
    checkinNote:"<b>Chegada recomendada: 07:54–08:09</b> (~75–90 min antes). Há controle de passaporte antes do embarque — confirme no e-mail/app da sua reserva se o tempo mínimo é este.",
    naoConfunda:["Horário certo é <b>09:24 da manhã</b>, bem mais cedo que o meio-dia do manual antigo — programe a saída de Paris com antecedência."]
  },
  {
    id:8, code:"ROTA 06B", title:"Amsterdam Centraal → Wibautstraat 150",
    dateLabel:"07 DEZ", orderISO:"2026-12-07T13:50:00",
    country:"nl", modeIcon:"🚇", durationLabel:"7–8 min",
    mapsQuery:"Volkshotel, Wibautstraat 150, Amsterdam",
    stayNotes:["🏨 <b>Volkshotel de novo (noite de 07/12):</b> horário de check-in " + NC + " — confira na reserva. Vocês chegam por volta de 14:15; se o quarto não estiver pronto, pergunte na recepção se guardam a mala."],
    chain:[{place:"Amsterdam Centraal"},{mode:"🚇 Metro 53/54"},{place:"Wibautstraat"}],
    legs:[
      { label:null, accent:"nl",
        ondeEstou:"Amsterdam Centraal, nível do metrô",
        oQuePegar:"Metrô GVB — linha 53 ou 54",
        direcao:"<b>Gaasperplas</b> (linha 53) ou <b>Gein</b> (linha 54)",
        paradas:["Nieuwmarkt","Waterlooplein","Weesperplein"],
        ondeDescer:"Wibautstraat",
        saida:NC,
        caminhada:NC,
        destino:"Volkshotel Amsterdam — Wibautstraat 150",
        duracao:"7–8 min",
        ticket:"GVB 1h = €3,40/pessoa, ou OVpay",
        mala:"Compatível. Elevador na estação: " + NC
      }
    ],
    naoConfunda:["É o mesmo metrô do dia 02 (Rota 01, trecho 2): direção <b>Gaasperplas ou Gein</b> — nunca \"Isolatorweg\"."]
  },
  {
    id:7, code:"ROTA 07", title:"Wibautstraat 150 → Schiphol",
    dateLabel:"08 DEZ", orderISO:"2026-12-08T16:00:00",
    country:"nl", modeIcon:"✈️", durationLabel:"~25–30 min (2 trechos)",
    mapsQuery:"Schiphol Airport",
    stayNotes:["🏨 <b>Volkshotel: checkout</b> " + NC + " — confira na reserva. Se o checkout for antes da saída para o aeroporto, pergunte se guardam a mala."],
    chain:[
      {place:"Volkshotel (Wibautstraat 150)"}, {mode:"🚇 Metro 53/54"},
      {place:"Amsterdam Centraal"}, {mode:"🚆 NS"},
      {place:"Schiphol Airport"}
    ],
    legs:[
      { label:"Trecho 1 — Metrô", accent:"nl",
        ondeEstou:"Volkshotel Amsterdam — Wibautstraat 150",
        oQuePegar:"Metrô GVB — linha 53 ou 54",
        direcao:"<b>Centraal Station</b>",
        paradas:["Weesperplein","Waterlooplein","Nieuwmarkt"],
        ondeDescer:"Amsterdam Centraal (estação terminal)",
        saida:NC,
        caminhada:NC + " (distância até a estação Wibautstraat)",
        destino:"Amsterdam Centraal",
        duracao:"7–8 min",
        ticket:"GVB 1h = €3,40/pessoa, ou OVpay",
        mala:"Compatível"
      },
      { label:"Trecho 2 — Trem", accent:"nl",
        ondeEstou:"Amsterdam Centraal",
        oQuePegar:"Trem NS (Sprinter)",
        direcao:"Trem que para em <b>Schiphol Airport</b> (direto)",
        paradas:["Amsterdam Sloterdijk","Amsterdam Lelylaan"],
        ondeDescer:"Schiphol Airport (estação dentro do aeroporto)",
        saida:"Siga sinalização do terminal / check-in",
        caminhada:"Não se aplica",
        destino:"Schiphol Airport — voo São Paulo 20:35",
        duracao:"15–17 min",
        ticket:"App NS, máquina ou OVpay — tarifa " + NC,
        mala:"Compatível"
      }
    ],
    recNote:"🕗 <b>Saída recomendada do Volkshotel (estimativa própria, não oficial):</b> ~16:50–17:20, para chegar ao Schiphol com ~2h30–3h de antecedência do voo das 20:35. Ajuste conforme a política de check-in internacional da companhia.",
    naoConfunda:[
      "No metrô, a direção é <b>Centraal Station</b>. Se aparecer Gaasperplas ou Gein, é o sentido contrário.",
      "No trem, confirme no painel que ele <b>PARA em Schiphol Airport</b>. O horário acima é estimativa, não reserva — confira o trem real no app NS no dia."
    ]
  }
];

/* STAYS: extraído por parsing dos cards de hospedagem do HTML original.
   checkinISO/checkoutISO são derivados dos próprios rótulos exibidos. */
const STAYS = [
  {
    id:"volkshotel",
    accent:"nl",
    kicker:"🇳🇱 Amsterdam · 02–04 dez",
    name:"Volkshotel Amsterdam",
    addr:"Wibautstraat 150 · Quarto XS",
    checkinLabel:"Qua 02/12 · a partir 16:00",
    checkoutLabel:"Sex 04/12 · até 12:00",
    checkinISO:"2026-12-02T16:00:00",
    checkoutISO:"2026-12-04T12:00:00",
    src:"Fonte: reserva Airbnb",
  },
  {
    id:"paris",
    accent:"fr",
    kicker:"🇫🇷 Paris · 04–07 dez",
    name:"Acomodação em Paris (Airbnb)",
    addr:"5 Cité du Cardinal Lemoine, 75005 · térreo (RDC)",
    checkinLabel:"Sex 04/12 · horário a confirmar",
    checkoutLabel:"Seg 07/12 · horário a confirmar",
    checkinISO:"2026-12-04T16:00:00",
    checkoutISO:"2026-12-07T07:20:00",
    timeUnconfirmed:true,
    src:"Fonte: reserva Airbnb",
  },
  {
    id:"volkshotel-2",
    accent:"nl",
    kicker:"🇳🇱 Amsterdam · 07–08 dez",
    name:"Volkshotel Amsterdam",
    addr:"Wibautstraat 150",
    checkinLabel:"Seg 07/12 · horário a confirmar",
    checkoutLabel:"Ter 08/12 · horário a confirmar",
    checkinISO:"2026-12-07T14:15:00",
    checkoutISO:"2026-12-08T12:00:00",
    timeUnconfirmed:true,
    src:"Fonte: informado pelo viajante (01/12/2026)",
  },
];
